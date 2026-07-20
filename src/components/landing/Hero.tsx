import { Link } from 'react-router';
import { Play, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 min-h-screen flex flex-col items-center justify-center overflow-hidden">

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-semibold text-5xl md:text-7xl leading-[1.1] tracking-tight mb-6 text-foreground"
        >
          The Visual Harmony Workspace for <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">Modern Music Producers.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl mb-10 leading-relaxed max-w-2xl text-muted-foreground"
        >
          Design chord progressions visually with an interactive harmony graph. Hear every idea instantly, experiment with advanced voicings, and export production-ready MIDI directly into your DAW.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <Link to="/workspace" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 font-medium text-base premium-button-primary !rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all">
            Start Composing <ArrowRight size={18} />
          </Link>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 font-medium text-base premium-button-secondary !rounded-full transition-all backdrop-blur-md">
            <Play size={16} />
            Watch Demo
          </button>
        </motion.div>
      </div>

      {/* Product Mockup */}
      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-6xl mx-auto mt-20 md:mt-32"
      >
        <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl md:rounded-[2rem] overflow-hidden premium-surface shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] group perspective-[2000px]">
          {/* Subtle inner glow */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(255,255,255,0.02)] z-20 pointer-events-none" />
          
          {/* Mockup Content - Placeholder for high fidelity UI */}
          <div className="absolute inset-0 bg-[#0d0d12] flex flex-col transform-gpu transition-transform duration-700">
            {/* Fake App Header */}
            <div className="h-12 border-b border-white/5 flex items-center px-6 gap-4 bg-[#111116]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
                <div className="w-3 h-3 rounded-full bg-white/10" />
              </div>
              <div className="mx-auto text-xs font-medium text-white/30 tracking-widest uppercase">ChordForge Workspace</div>
            </div>
            
            {/* Fake App Body */}
            <div className="flex-1 flex">
              {/* Sidebar */}
              <div className="w-64 border-r border-white/5 bg-[#0f0f14] p-6 hidden md:block">
                <div className="h-8 bg-white/5 rounded-md mb-6 w-3/4" />
                <div className="space-y-4">
                  <div className="h-4 bg-white/5 rounded w-full" />
                  <div className="h-4 bg-white/5 rounded w-5/6" />
                  <div className="h-4 bg-white/5 rounded w-4/6" />
                </div>
              </div>
              
              {/* Main Canvas Area */}
              <div className="flex-1 relative overflow-hidden bg-[#0a0a0e] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')]">
                {/* Floating Node 1 */}
                <div className="absolute top-[30%] left-[25%] w-40 h-24 rounded-xl bg-white/5 border border-white/10 shadow-xl backdrop-blur-md flex flex-col p-4">
                   <div className="text-lg font-semibold text-white/90">C Maj9</div>
                   <div className="text-xs text-white/40 mt-1">I chord</div>
                </div>
                {/* Floating Node 2 */}
                <div className="absolute top-[45%] left-[55%] w-40 h-24 rounded-xl bg-primary/20 border border-primary/30 shadow-[0_0_30px_rgba(var(--primary),0.2)] backdrop-blur-md flex flex-col p-4">
                   <div className="text-lg font-semibold text-primary">F Lydian</div>
                   <div className="text-xs text-primary/60 mt-1">IV chord</div>
                </div>
                {/* Connection line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <path d="M 280 180 Q 400 180 440 240" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
