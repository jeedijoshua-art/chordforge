import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

const features = [
  "Visual Node-Based Editing",
  "Real-Time Tone.js Playback",
  "Strict Music Theory Engine",
  "Interactive Chord Inspector",
  "Drag-and-Drop MIDI Export",
  "Advanced Jazz Voicings",
  "Custom Progression Routing"
];

export default function Comparison() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-3">The New Standard</h2>
          <p className="text-3xl md:text-4xl font-medium tracking-tight text-white/90">Why producers choose ChordForge.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl premium-surface overflow-hidden shadow-2xl"
        >
          <div className="grid grid-cols-3 border-b border-white/10 bg-black/40">
            <div className="p-6"></div>
            <div className="p-6 text-center border-l border-white/10">
              <span className="font-semibold text-lg text-white/60">Traditional Generators</span>
            </div>
            <div className="p-6 text-center border-l border-primary/30 bg-primary/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary" />
              <div className="absolute inset-0 bg-primary/10 blur-xl pointer-events-none" />
              <span className="relative font-bold text-lg text-white">ChordForge</span>
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {features.map((feature, i) => (
              <div key={i} className="grid grid-cols-3 hover:bg-white/[0.02] transition-colors">
                <div className="p-5 flex items-center">
                  <span className="text-sm font-medium text-white/80">{feature}</span>
                </div>
                <div className="p-5 flex items-center justify-center border-l border-white/10">
                  {i % 2 !== 0 && i !== 1 ? (
                    <Check size={18} className="text-white/30" />
                  ) : (
                    <X size={18} className="text-white/10" />
                  )}
                </div>
                <div className="p-5 flex items-center justify-center border-l border-primary/20 bg-primary/[0.02]">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 shadow-[0_0_10px_rgba(var(--primary),0.2)]">
                    <Check size={14} className="text-primary" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
