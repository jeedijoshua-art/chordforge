import * as Tone from 'tone';

export class TransportEngine {
  private static eventId: number | null = null;
  private static updateCallback: ((beat: number, measure: number) => void) | null = null;

  private static metronomeSynth: Tone.Synth | null = null;
  private static metronomeEventId: number | null = null;

  static initialize() {
    Tone.Transport.bpm.value = 120;
    Tone.Transport.timeSignature = [4, 4];

    if (!this.metronomeSynth) {
      this.metronomeSynth = new Tone.Synth({
        oscillator: { type: 'square' },
        envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.1 }
      }).toDestination();
    }
  }

  static setTempo(bpm: number) {
    Tone.Transport.bpm.value = bpm;
  }

  static setTimeSignature(ts: string) {
    const [num, den] = ts.split('/').map(Number);
    if (!isNaN(num) && !isNaN(den)) {
      Tone.Transport.timeSignature = [num, den];
    }
  }

  static setLoop(loop: boolean, start: string = '0:0:0', end: string = '1:0:0') {
    Tone.Transport.loop = loop;
    Tone.Transport.loopStart = start;
    Tone.Transport.loopEnd = end;
  }

  static updateMetronome(enabled: boolean, accentFirstBeat: boolean, volume: number) {
    if (this.metronomeSynth) {
      const db = volume === 0 ? -Infinity : 20 * Math.log10(volume / 100);
      this.metronomeSynth.volume.value = db;
    }

    if (this.metronomeEventId !== null) {
      Tone.Transport.clear(this.metronomeEventId);
      this.metronomeEventId = null;
    }

    if (enabled && this.metronomeSynth) {
      const ts = Tone.Transport.timeSignature;
      const den = Array.isArray(ts) ? ts[1] : 4;
      const beatUnit = `${den}n`;

      this.metronomeEventId = Tone.Transport.scheduleRepeat((time) => {
        if (!this.metronomeSynth) return;
        
        const position = Tone.Transport.position.toString().split(':');
        const beat = parseInt(position[1]);
        
        if (beat === 0 && accentFirstBeat) {
          this.metronomeSynth.triggerAttackRelease("C6", "32n", time, 1);
        } else {
          this.metronomeSynth.triggerAttackRelease("C5", "32n", time, 0.5);
        }
      }, beatUnit);
    }
  }

  static play() {
    Tone.Transport.start();
  }

  static pause() {
    Tone.Transport.pause();
  }

  static stop() {
    Tone.Transport.stop();
    Tone.Transport.position = 0;
    if (this.updateCallback) {
      this.updateCallback(1, 1);
    }
  }

  static onUpdate(callback: (beat: number, measure: number) => void) {
    this.updateCallback = callback;
    
    // Clear existing schedule
    if (this.eventId !== null) {
      Tone.Transport.clear(this.eventId);
    }
    
    // Schedule an event every 16th note to update UI transport position
    this.eventId = Tone.Transport.scheduleRepeat((time) => {
      const position = Tone.Transport.position.toString().split(':');
      const measure = parseInt(position[0]) + 1;
      const beat = parseInt(position[1]) + 1;
      
      Tone.Draw.schedule(() => {
        if (this.updateCallback) {
          this.updateCallback(beat, measure);
        }
      }, time);
    }, '16n');
  }

  static dispose() {
    Tone.Transport.stop();
    if (this.eventId !== null) {
      Tone.Transport.clear(this.eventId);
    }
    if (this.metronomeEventId !== null) {
      Tone.Transport.clear(this.metronomeEventId);
    }
    this.updateCallback = null;
    
    if (this.metronomeSynth) {
      this.metronomeSynth.dispose();
      this.metronomeSynth = null;
    }
  }

  static scheduleOnce(callback: (time: number) => void, time: string) {
    Tone.Transport.scheduleOnce(callback, time);
  }

  static getState(): string {
    return Tone.Transport.state;
  }
}
