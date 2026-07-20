import { motion } from 'motion/react';
import { BookOpen, Network, Play, SlidersHorizontal, Layers, Download } from 'lucide-react';

const features = [
  {
    icon: <BookOpen size={18} className="text-white/60 group-hover:text-white transition-colors" />,
    title: "Music Theory Engine",
    description: "Built on Tonal.js, ensuring every progression follows strict theoretical rules."
  },
  {
    icon: <Network size={18} className="text-white/60 group-hover:text-white transition-colors" />,
    title: "Visual Harmony Graph",
    description: "Map out your song structure visually instead of staring at a piano roll."
  },
  {
    icon: <Play size={18} className="text-white/60 group-hover:text-white transition-colors" />,
    title: "Real-Time Playback",
    description: "Hear your changes instantly with our integrated Tone.js audio engine."
  },
  {
    icon: <SlidersHorizontal size={18} className="text-white/60 group-hover:text-white transition-colors" />,
    title: "Interactive Inspector",
    description: "Tweak individual chord properties, inversions, and extensions with precision."
  },
  {
    icon: <Layers size={18} className="text-white/60 group-hover:text-white transition-colors" />,
    title: "Advanced Voicings",
    description: "Move beyond basic triads with complex jazz voicings and voice leading."
  },
  {
    icon: <Download size={18} className="text-white/60 group-hover:text-white transition-colors" />,
    title: "MIDI Export",
    description: "Drag and drop your finished progression directly into Ableton, Logic, or FL Studio."
  }
];

export default function FeatureGrid() {
  return (
    <section id="features" className="py-24 md:py-32 px-6 md:px-12 bg-transparent border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 md:mb-24">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-3">Core Features</h2>
          <p className="text-3xl md:text-4xl font-medium tracking-tight text-white/90 max-w-2xl">Everything you need to write better music, faster.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2" />
              </div>

              <div className="w-10 h-10 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center mb-6 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-lg font-medium text-white/90 mb-3 group-hover:text-white transition-colors">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
