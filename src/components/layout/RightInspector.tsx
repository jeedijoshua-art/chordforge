import { useChordStore } from '../../store/useChordStore';
import { CHORD_QUALITY_MAPPING } from '../../engine/TheoryEngine';
import { motion } from 'motion/react';
import { ChevronDown, SlidersHorizontal, Settings2, FileAudio } from 'lucide-react';

const INVERSIONS = ["Root Position", "1st Inversion", "2nd Inversion", "3rd Inversion"];
const VOICINGS = ["Closed", "Open", "Drop 2", "Drop 3", "Spread", "Piano", "Guitar", "Jazz"];
const DURATIONS = ["1/8", "1/4", "1/2", "1 Bar", "2 Bars", "4 Bars", "8 Bars"];
const OCTAVES = [2, 3, 4, 5, 6];

export default function RightInspector() {
  const { selectedNodeId, nodes, updateNodeData } = useChordStore();
  
  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="w-80 h-full premium-surface flex items-center justify-center p-6 text-center z-10">
        <p className="text-xs text-muted-foreground tracking-tight font-medium">Select a Harmony Block to inspect</p>
      </div>
    );
  }

  const { data } = selectedNode;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="w-80 h-full premium-surface flex flex-col z-10">
      <div className="p-5 border-b border-white/5 bg-[rgba(20,28,45,0.2)]">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-1">Inspector</h2>
        <p className="text-xs font-mono text-primary/70">{selectedNode.id}</p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        key={selectedNode.id}
        className="flex-1 overflow-y-auto p-5 space-y-6"
      >
        {/* Header summary */}
        <motion.div variants={itemVariants as any} className="glass-input p-4 flex justify-between items-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50" />
          <div className="relative z-10">
            <div className="text-[10px] font-bold text-primary mb-1 tracking-wider">{data.romanNumeral} ({data.function})</div>
            <div className="text-2xl font-bold text-foreground leading-none">{data.name}</div>
          </div>
          <div className="text-right relative z-10">
            <div className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-1">Degree</div>
            <div className="text-xl font-bold text-primary">{data.scaleDegree}</div>
          </div>
        </motion.div>

        {/* Notes & Intervals */}
        <motion.div variants={itemVariants as any} className="space-y-4">
          <div className="flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
            <FileAudio size={12} className="text-primary" />
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-foreground">Harmony Details</h3>
          </div>
          
          <div>
            <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Notes</label>
            <div className="flex gap-1.5 flex-wrap">
              {data.notes.map((note, i) => (
                <div key={i} className="px-2 py-1 bg-[rgba(120,185,255,0.08)] border border-[rgba(120,185,255,0.2)] rounded text-[11px] font-semibold text-primary">
                  {note}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Intervals</label>
            <div className="flex gap-1.5 flex-wrap">
              {data.intervals.map((interval, i) => (
                <div key={i} className="px-2 py-1 bg-[rgba(255,255,255,0.03)] border border-white/10 rounded text-[11px] font-medium text-muted-foreground">
                  {interval}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Voicing Settings */}
        <motion.div variants={itemVariants as any} className="space-y-4 pt-2">
          <div className="flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
            <Settings2 size={12} className="text-secondary" />
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-foreground">Voicing Setup</h3>
          </div>

          <div>
            <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Chord Type</label>
            <div className="relative">
              <select 
                className="w-full glass-input px-3 py-2 text-sm text-foreground appearance-none focus:text-primary transition-colors cursor-pointer"
                value={data.quality}
                onChange={(e) => updateNodeData(selectedNode.id, { quality: e.target.value })}
              >
                {Object.keys(CHORD_QUALITY_MAPPING).map(q => (
                  <option key={q} value={q} className="bg-[#10141F]">{q}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-2.5 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Inversion</label>
              <div className="relative">
                <select 
                  className="w-full glass-input px-3 py-2 text-xs text-foreground appearance-none focus:text-primary transition-colors cursor-pointer"
                  value={data.inversion}
                  onChange={(e) => updateNodeData(selectedNode.id, { inversion: e.target.value })}
                >
                  {INVERSIONS.map(inv => <option key={inv} value={inv} className="bg-[#10141F]">{inv}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-2.5 text-muted-foreground pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Voicing</label>
              <div className="relative">
                <select 
                  className="w-full glass-input px-3 py-2 text-xs text-foreground appearance-none focus:text-primary transition-colors cursor-pointer"
                  value={data.voicing}
                  onChange={(e) => updateNodeData(selectedNode.id, { voicing: e.target.value })}
                >
                  {VOICINGS.map(v => <option key={v} value={v} className="bg-[#10141F]">{v}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-2.5 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Duration</label>
              <div className="relative">
                <select 
                  className="w-full glass-input px-3 py-2 text-xs text-foreground appearance-none focus:text-primary transition-colors cursor-pointer"
                  value={data.duration}
                  onChange={(e) => updateNodeData(selectedNode.id, { duration: e.target.value })}
                >
                  {DURATIONS.map(d => <option key={d} value={d} className="bg-[#10141F]">{d}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-2.5 text-muted-foreground pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Octave</label>
              <div className="relative">
                <select 
                  className="w-full glass-input px-3 py-2 text-xs text-foreground appearance-none focus:text-primary transition-colors cursor-pointer"
                  value={data.octave}
                  onChange={(e) => updateNodeData(selectedNode.id, { octave: Number(e.target.value) })}
                >
                  {OCTAVES.map(o => <option key={o} value={o} className="bg-[#10141F]">{o}</option>)}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-2.5 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Playback Parameters */}
        <motion.div variants={itemVariants as any} className="space-y-5 pt-2">
          <div className="flex items-center gap-2 mb-3 border-b border-white/5 pb-2">
            <SlidersHorizontal size={12} className="text-accent" />
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-foreground">Performance</h3>
          </div>
          
          <div className="group">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">Velocity</label>
              <span className="text-[10px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">{data.velocity}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="127" 
              value={data.velocity}
              onChange={(e) => updateNodeData(selectedNode.id, { velocity: Number(e.target.value) })}
              className="w-full"
            />
          </div>
          
          <div className="group">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">Transpose</label>
              <span className="text-[10px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">{data.transpose > 0 ? `+${data.transpose}` : data.transpose}</span>
            </div>
            <input 
              type="range" 
              min="-12" 
              max="12" 
              step="1"
              value={data.transpose}
              onChange={(e) => updateNodeData(selectedNode.id, { transpose: Number(e.target.value) })}
              className="w-full"
            />
          </div>

          <div className="group">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">Humanization</label>
              <span className="text-[10px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">{data.humanization}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={data.humanization}
              onChange={(e) => updateNodeData(selectedNode.id, { humanization: Number(e.target.value) })}
              className="w-full"
            />
          </div>

          <div className="group">
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">Swing</label>
              <span className="text-[10px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">{data.swing}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={data.swing}
              onChange={(e) => updateNodeData(selectedNode.id, { swing: Number(e.target.value) })}
              className="w-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
