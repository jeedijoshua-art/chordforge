import { create } from 'zustand';
import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react';
import { HarmonyBlockData, TheoryEngine } from '../engine/TheoryEngine';

export type { HarmonyBlockData };

export type AppState = {
  // Global Settings
  rootKey: string;
  scale: string;
  bpm: number;
  timeSignature: string;
  volume: number;
  gridResolution: string;

  // Metronome Settings
  metronomeEnabled: boolean;
  metronomeAccentFirstBeat: boolean;
  metronomeVolume: number;
  countInEnabled: boolean;

  // React Flow State
  nodes: Node<HarmonyBlockData>[];
  edges: Edge[];
  selectedNodeId: string | null;

  // Playback State
  isPlaying: boolean;
  isPaused: boolean;
  loopEnabled: boolean;
  playbackNodeId: string | null;
  currentNode: Node<HarmonyBlockData> | null;
  currentChord: string | null;
  currentBeat: number;
  currentMeasure: number;

  // Actions
  setRootKey: (key: string) => void;
  setScale: (scale: string) => void;
  setBpm: (bpm: number) => void;
  setTimeSignature: (ts: string) => void;
  setVolume: (volume: number) => void;
  setGridResolution: (res: string) => void;
  
  toggleMetronome: () => void;
  setMetronomeAccentFirstBeat: (accent: boolean) => void;
  setMetronomeVolume: (volume: number) => void;
  toggleCountIn: () => void;

  onNodesChange: OnNodesChange<Node<HarmonyBlockData>>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  setNodes: (nodes: Node<HarmonyBlockData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  addNode: (node: Node<HarmonyBlockData>) => void;
  setSelectedNodeId: (id: string | null) => void;
  updateNodeData: (id: string, data: Partial<HarmonyBlockData>) => void;

  togglePlayback: () => void;
  setIsPlaying: (playing: boolean) => void;
  setIsPaused: (paused: boolean) => void;
  stopPlayback: () => void;
  setPlaybackNodeId: (id: string | null) => void;
  setPlaybackState: (state: Partial<{ currentNode: Node<HarmonyBlockData> | null, currentChord: string | null, currentBeat: number, currentMeasure: number, isPlaying: boolean, isPaused: boolean }>) => void;
  toggleLoop: () => void;
};

export const useChordStore = create<AppState>((set, get) => ({
  rootKey: 'C',
  scale: 'major',
  bpm: 120,
  timeSignature: '4/4',
  volume: 75,
  gridResolution: '1 Bar',

  metronomeEnabled: false,
  metronomeAccentFirstBeat: true,
  metronomeVolume: 50,
  countInEnabled: false,

  nodes: [],
  edges: [],
  selectedNodeId: null,

  isPlaying: false,
  isPaused: false,
  loopEnabled: false,
  playbackNodeId: null,
  currentNode: null,
  currentChord: null,
  currentBeat: 1,
  currentMeasure: 1,

  setRootKey: (rootKey) => {
    set({ rootKey });
    const { scale, nodes } = get();
    const updatedNodes = nodes.map(n => ({
      ...n,
      data: {
        ...n.data,
        ...TheoryEngine.recalculateChord(n.data, rootKey, scale)
      }
    }));
    set({ nodes: updatedNodes });
  },
  
  setScale: (scale) => {
    set({ scale });
    const { rootKey, nodes } = get();
    const updatedNodes = nodes.map(n => ({
      ...n,
      data: {
        ...n.data,
        ...TheoryEngine.recalculateChord(n.data, rootKey, scale)
      }
    }));
    set({ nodes: updatedNodes });
  },

  setBpm: (bpm) => set({ bpm }),
  setTimeSignature: (timeSignature) => set({ timeSignature }),
  setVolume: (volume) => set({ volume }),
  setGridResolution: (gridResolution) => set({ gridResolution }),
  
  toggleMetronome: () => set({ metronomeEnabled: !get().metronomeEnabled }),
  setMetronomeAccentFirstBeat: (metronomeAccentFirstBeat) => set({ metronomeAccentFirstBeat }),
  setMetronomeVolume: (metronomeVolume) => set({ metronomeVolume }),
  toggleCountIn: () => set({ countInEnabled: !get().countInEnabled }),

  onNodesChange: (changes: NodeChange<Node<HarmonyBlockData>>[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection: Connection) => {
    set({
      edges: addEdge({ ...connection, animated: true, style: { stroke: 'rgba(175, 210, 250, 0.5)', strokeWidth: 2 } }, get().edges),
    });
  },
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  addNode: (node) => set({ nodes: [...get().nodes, node] }),
  setSelectedNodeId: (id) => set({ selectedNodeId: id }),
  updateNodeData: (id, data) => {
    set({
      nodes: get().nodes.map((n) => {
        if (n.id === id) {
          const mergedData = { ...n.data, ...data };
          
          import('../engine/PlaybackEngine').then(m => {
            m.PlaybackEngine.playChord(mergedData as HarmonyBlockData, mergedData.velocity as number || 85);
          });
          
          return { ...n, data: mergedData as HarmonyBlockData };
        }
        return n;
      }),
    });
  },

  togglePlayback: () => set({ isPlaying: !get().isPlaying }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setIsPaused: (paused) => set({ isPaused: paused }),
  stopPlayback: () => set({ isPlaying: false, isPaused: false, playbackNodeId: null, currentNode: null, currentChord: null, currentBeat: 1, currentMeasure: 1 }),
  setPlaybackNodeId: (id) => set({ playbackNodeId: id }),
  setPlaybackState: (state) => set(state),
  toggleLoop: () => set({ loopEnabled: !get().loopEnabled }),
}));
