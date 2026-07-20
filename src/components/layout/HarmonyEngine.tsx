import { useMemo } from 'react';
import { useChordStore } from '../../store/useChordStore';
import { TheoryEngine, HarmonyBlockData } from '../../engine/TheoryEngine';

const NOTES = ['C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B'];
const SCALES = [
  'major', 'natural minor', 'harmonic minor', 'melodic minor',
  'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian',
  'major pentatonic', 'minor pentatonic', 'blues', 'chromatic', 'whole tone'
];

export default function HarmonyEngine() {
  const { rootKey, scale, setRootKey, setScale } = useChordStore();

  const generatedChords = useMemo(() => {
    try {
      return TheoryEngine.generateDiatonicChords(rootKey, scale);
    } catch (e) {
      console.error("Failed to generate chords:", e);
      return [];
    }
  }, [rootKey, scale]);

  const onDragStart = (event: React.DragEvent, chordData: HarmonyBlockData) => {
    event.dataTransfer.setData('application/reactflow', 'harmonyBlock');
    event.dataTransfer.setData('application/chordData', JSON.stringify(chordData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-72 h-full premium-surface shadow-floating flex flex-col z-10">
      <div className="p-6 border-b border-border">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-6">Harmony Engine</h2>
        
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Root Key</label>
            <select 
              className="w-full glass-input px-3 py-2 text-sm text-foreground appearance-none"
              value={rootKey}
              onChange={(e) => setRootKey(e.target.value)}
            >
              {NOTES.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Scale</label>
            <select 
              className="w-full glass-input px-3 py-2 text-sm text-foreground capitalize appearance-none"
              value={scale}
              onChange={(e) => setScale(e.target.value)}
            >
              {SCALES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4">Generated Chords</div>
        
        <div className="grid grid-cols-2 gap-3">
          {generatedChords.map((chord, i) => (
            <div
              key={i}
              draggable
              onDragStart={(e) => onDragStart(e, chord)}
              className="glass-input p-3 cursor-grab hover:border-primary/40 transition-all active:cursor-grabbing hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
            >
              <div className="text-[9px] font-bold text-primary mb-1">{chord.romanNumeral}</div>
              <div className="text-lg font-bold text-foreground leading-none">{chord.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
