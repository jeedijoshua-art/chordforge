import { motion } from 'motion/react';
import { Settings2, Network, Play, Download, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: <Settings2 size={24} className="text-white/70" />,
    title: "Choose Key & Scale",
    description: "Start with a musical foundation."
  },
  {
    icon: <Network size={24} className="text-primary/90" />,
    title: "Build Harmony Graph",
    description: "Connect chords visually."
  },
  {
    icon: <Play size={24} className="text-white/70" />,
    title: "Preview Instantly",
    description: "Hear progressions in real-time."
  },
  {
    icon: <Download size={24} className="text-white/70" />,
    title: "Export MIDI",
    description: "Drop directly into your DAW."
  }
];

export default function Workflow() {
  return (
    <section id="workflow" className="py-24 md:py-32 px-6 md:px-12 border-t border-white/5 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-3">Trusted Workflow</h2>
          <p className="text-3xl md:text-4xl font-medium tracking-tight text-white/90">From idea to DAW in seconds.</p>
        </div>

        <div className="flex flex-col md:flex-row items-start justify-between relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0" />
          
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center w-full md:w-1/4 mb-12 md:mb-0 group"
            >
              <div className="w-14 h-14 rounded-full bg-[#111114] border border-white/10 flex items-center justify-center mb-6 group-hover:border-primary/40 group-hover:bg-primary/5 transition-all duration-500 shadow-[0_0_0_rgba(0,0,0,0)] group-hover:shadow-[0_0_20px_rgba(var(--primary),0.15)]">
                {step.icon}
              </div>
              <h3 className="text-lg font-medium text-white/90 mb-2">{step.title}</h3>
              <p className="text-sm text-white/50 max-w-[200px]">{step.description}</p>
              
              {/* Mobile Arrow */}
              {i < steps.length - 1 && (
                <div className="md:hidden mt-8 text-white/10">
                  <ArrowRight size={20} className="rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
