import { Music, Save, Download, Undo, Redo, BellRing } from 'lucide-react';
import { motion } from 'motion/react';

export default function TopNavigation() {
  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="h-14 premium-surface flex items-center justify-between px-6 z-50 sticky top-0"
    >
      {/* Left */}
      <div className="flex items-center gap-6 min-w-[300px]">
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 5 }}
            className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#10141F] to-primary/20 border border-primary/30"
          >
            <Music size={16} className="text-primary" />
          </motion.div>
          <div>
            <h1 className="text-foreground tracking-tight leading-tight">ChordForge</h1>
            <span className="text-[10px] text-muted-foreground font-medium">Untitled Project</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-l border-border pl-6">
          <motion.button 
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg transition-colors"
          >
            <Undo size={14} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg transition-colors"
          >
            <Redo size={14} />
          </motion.button>
        </div>
      </div>

      {/* Center - Empty or minimal */}
      <div className="flex items-center gap-4">
      </div>

      {/* Right */}
      <div className="flex items-center gap-6 min-w-[300px] justify-end">
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 10 }}
          whileTap={{ scale: 0.95 }}
          className="text-muted-foreground hover:text-primary transition-colors mr-2"
        >
          <BellRing size={16} />
        </motion.button>

        <div className="flex items-center gap-3 border-l border-border pl-6">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-colors"
          >
            <Save size={16} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2 premium-button-primary text-xs font-semibold"
          >
            <Download size={14} /> Export MIDI
          </motion.button>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#10141F] to-primary/20 border border-primary/30 ml-2 flex items-center justify-center text-xs font-bold text-primary cursor-pointer shadow-[0_0_12px_rgba(120,185,255,0.3)]"
          >
            CF
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

