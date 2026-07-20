import * as Tone from 'tone';
import { Edge, Node } from '@xyflow/react';
import { HarmonyBlockData, useChordStore } from '../store/useChordStore';

import { ProgressionEngine } from './ProgressionEngine';
import { TransportEngine } from './TransportEngine';
import { VoicingEngine } from './VoicingEngine';

export class PlaybackEngine {
  private static synth: Tone.PolySynth | null = null;
  private static sequence: Tone.Part | null = null;
  private static initialized = false;

  static async initialize() {
    if (this.initialized) return;
    await Tone.start();
    
    this.synth = new Tone.PolySynth(Tone.Synth, {
      envelope: {
        attack: 0.05,
        decay: 0.2,
        sustain: 0.8,
        release: 1
      },
      volume: -8
    }).toDestination();

    TransportEngine.initialize();
    
    TransportEngine.onUpdate((beat, measure) => {
      const store = useChordStore.getState();
      if (store.isPlaying && !store.isPaused) {
        store.setPlaybackState({ currentBeat: beat, currentMeasure: measure });
      }
    });

    this.initialized = true;
  }

  static setVolume(volume: number) {
    if (this.synth) {
      // Map 0-100 to decibels (-60 to 0) roughly
      const db = volume === 0 ? -Infinity : 20 * Math.log10(volume / 100);
      this.synth.volume.value = db;
    }
  }

  static async playChord(data: HarmonyBlockData, velocity: number = 85) {
    await this.initialize();
    if (!this.synth) return;
    
    // Always generate exact notes based on inspector properties right before playback
    const playbackNotes = VoicingEngine.generatePlaybackNotes(data);
    
    // Play immediately outside of transport scheduling for previews
    const toneVelocity = velocity / 127;
    this.synth.triggerAttackRelease(playbackNotes, "2n", undefined, toneVelocity);
  }

  static stopChord() {
    if (this.synth) {
      this.synth.releaseAll();
    }
  }

  static async playProgression(nodes: Node<HarmonyBlockData>[], edges: Edge[]) {
    await this.initialize();
    if (!this.synth) return;

    this.stop(); // Clear any existing sequence

    const orderedNodes = ProgressionEngine.buildSequence(nodes, edges);
    if (orderedNodes.length === 0) {
      useChordStore.getState().stopPlayback();
      return;
    }

    const store = useChordStore.getState();
    TransportEngine.setTempo(store.bpm);
    TransportEngine.setTimeSignature(store.timeSignature);
    TransportEngine.updateMetronome(store.metronomeEnabled, store.metronomeAccentFirstBeat, store.metronomeVolume);

    // Map durations to Tone.Time expressions
    const durationMap: Record<string, string> = {
      "1/8": "8n",
      "1/4": "4n",
      "1/2": "2n",
      "1 Bar": "1m",
      "2 Bars": "2m",
      "4 Bars": "4m",
      "8 Bars": "8m"
    };

    let currentTime = 0; // seconds

    const events = orderedNodes.map((node) => {
      const durationStr = typeof node.data.duration === 'string' ? node.data.duration : "1 Bar";
      const duration = durationMap[durationStr] || "1m";
      const durationSecs = Tone.Time(duration).toSeconds();
      
      const eventTime = currentTime;
      currentTime += durationSecs;

      return {
        time: eventTime,
        node,
        duration: durationSecs
      };
    });

    const loopEnd = currentTime;
    TransportEngine.setLoop(store.loopEnabled, '0', loopEnd.toString());

    this.sequence = new Tone.Part((time, value) => {
      const node = value.node;
      
      // REQUIRED PIPELINE: Read latest node data from store to prevent stale data
      const latestNode = useChordStore.getState().nodes.find(n => n.id === node.id) || node;
      
      // Generate accurate notes on the fly using VoicingEngine
      const playbackNotes = VoicingEngine.generatePlaybackNotes(latestNode.data);
      
      const velocityNum = typeof latestNode.data.velocity === 'number' ? latestNode.data.velocity : 85;
      let toneVelocity = velocityNum / 127;
      
      // Humanization: random offset up to 30ms based on percentage
      const humanizationNum = typeof latestNode.data.humanization === 'number' ? latestNode.data.humanization : 0;
      let timeOffset = 0;
      if (humanizationNum > 0) {
        const maxOffset = 0.03; // 30ms
        timeOffset = (Math.random() * maxOffset * 2 - maxOffset) * (humanizationNum / 100);
        // Vary velocity slightly too
        toneVelocity += (Math.random() * 0.2 - 0.1) * (humanizationNum / 100);
        toneVelocity = Math.max(0, Math.min(1, toneVelocity));
      }
      
      // Swing (approximate: if time is on an off-beat)
      const swingNum = typeof latestNode.data.swing === 'number' ? latestNode.data.swing : 0;
      if (swingNum > 0) {
        const eighthNote = Tone.Time("8n").toSeconds();
        const beatPosition = value.time / eighthNote;
        if (Math.abs(beatPosition - Math.round(beatPosition)) < 0.1 && Math.round(beatPosition) % 2 !== 0) {
          timeOffset += (swingNum / 100) * (eighthNote * 0.5);
        }
      }

      const finalTime = time + timeOffset;

      this.synth!.triggerAttackRelease(playbackNotes, value.duration, finalTime, toneVelocity);
      
      Tone.Draw.schedule(() => {
        useChordStore.getState().setPlaybackNodeId(latestNode.id);
        useChordStore.getState().setPlaybackState({
          currentNode: latestNode,
          currentChord: typeof latestNode.data.name === 'string' ? latestNode.data.name : "Unknown"
        });
      }, finalTime);
    }, events).start(0);

    // Handle end of sequence if not looping
    if (!store.loopEnabled) {
      TransportEngine.scheduleOnce((time) => {
        Tone.Draw.schedule(() => {
          this.stop();
        }, time);
      }, loopEnd.toString());
    }

    useChordStore.getState().setIsPlaying(true);
    useChordStore.getState().setIsPaused(false);
    TransportEngine.play();
  }

  static stop() {
    TransportEngine.stop();
    if (this.sequence) {
      this.sequence.dispose();
      this.sequence = null;
    }
    if (this.synth) {
      this.synth.releaseAll();
    }
    useChordStore.getState().stopPlayback();
  }

  static pause() {
    TransportEngine.pause();
    useChordStore.getState().setIsPaused(true);
    useChordStore.getState().setIsPlaying(false);
    if (this.synth) {
      this.synth.releaseAll();
    }
  }

  static resume() {
    if (TransportEngine.getState() === 'paused') {
      TransportEngine.play();
      useChordStore.getState().setIsPaused(false);
      useChordStore.getState().setIsPlaying(true);
    }
  }
  
  static toggleLoop() {
    const store = useChordStore.getState();
    TransportEngine.setLoop(store.loopEnabled);
  }

  static dispose() {
    this.stop();
    TransportEngine.dispose();
    if (this.synth) {
      this.synth.dispose();
      this.synth = null;
    }
    this.initialized = false;
  }
}
