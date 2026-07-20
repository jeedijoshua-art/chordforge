import { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { HarmonyBlockData, useChordStore } from '../../store/useChordStore';
import { PlaybackEngine } from '../../engine/PlaybackEngine';
import { Node } from '@xyflow/react';
import { motion } from 'motion/react';

export type HarmonyNodeType = Node<HarmonyBlockData, 'harmonyBlock'>;

function HarmonyBlockNode({ id, data, selected }: NodeProps<HarmonyNodeType>) {
  const playbackNodeId = useChordStore(state => state.playbackNodeId);
  const isPlaying = playbackNodeId === id;

  const handlePointerDown = () => {
    PlaybackEngine.playChord(data, data.velocity);
  };

  return (
    <motion.div
      onPointerDown={handlePointerDown}
      className={`relative flex flex-col p-4 w-40 h-32 cursor-pointer transition-colors ${selected ? 'z-10' : ''} ${isPlaying ? 'z-20' : ''}`}
      style={{
        borderRadius: '18px',
        backgroundColor: 'rgba(20, 28, 45, 0.45)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: `1px solid ${selected ? 'rgba(120, 185, 255, 0.8)' : isPlaying ? 'rgba(120, 185, 255, 1)' : 'rgba(255, 255, 255, 0.08)'}`,
      }}
      animate={{
        scale: isPlaying ? 1.05 : selected ? 1.03 : 1,
        boxShadow: isPlaying
          ? '0px 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 40px rgba(120,185,255,0.8)'
          : selected
            ? '0px 12px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 24px rgba(120,185,255,0.4)'
            : '0px 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
        borderColor: isPlaying ? 'rgba(120, 185, 255, 1)' : selected ? 'rgba(120, 185, 255, 0.8)' : 'rgba(255, 255, 255, 0.08)',
        backgroundColor: isPlaying ? 'rgba(120, 185, 255, 0.15)' : 'rgba(20, 28, 45, 0.45)'
      }}
      whileHover={{
        scale: isPlaying ? 1.05 : selected ? 1.03 : 1.01,
        boxShadow: isPlaying 
          ? '0px 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 40px rgba(120,185,255,0.8)'
          : '0px 12px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 20px rgba(120,185,255,0.2)'
      }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25
      }}
    >
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-[rgba(255,255,255,0.1)] border-border" />
      
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold tracking-widest text-primary">
          {data.romanNumeral}
        </span>
        <motion.button 
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
          whileTap={{ scale: 0.9 }}
          className="w-6 h-6 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.05)] transition-colors"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </motion.button>
      </div>

      <div className="flex-1 flex items-center">
        <span className="text-3xl font-bold text-foreground tracking-tight">
          {data.name}
        </span>
      </div>

      <div className="text-[10px] text-muted-foreground mt-auto truncate">
        {data.notes.join(' - ')}
      </div>

      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-primary border-primary/20" />
    </motion.div>
  );
}

export default memo(HarmonyBlockNode);

