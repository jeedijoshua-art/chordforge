import { motion } from 'motion/react';

const stats = [
  { value: "40+", label: "Scales" },
  { value: "100+", label: "Chord Variations" },
  { value: "0ms", label: "Playback Latency" },
  { value: "100%", label: "DAW Compatible" }
];

export default function Statistics() {
  return (
    <section className="py-20 px-6 md:px-12 bg-transparent border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(24,35,80,0.2)_0%,transparent_100%)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/5">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`flex flex-col items-center text-center ${i !== 0 ? 'pl-8 md:pl-12' : ''}`}
            >
              <div className="text-4xl md:text-5xl font-light text-white tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                {stat.value}
              </div>
              <div className="text-sm font-medium tracking-wide uppercase text-white/40">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
