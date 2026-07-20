import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, Sliders, PlayCircle, Piano } from 'lucide-react';

const tabs = [
  { id: 'workspace', label: 'Workspace', icon: <LayoutDashboard size={16} /> },
  { id: 'inspector', label: 'Inspector', icon: <Sliders size={16} /> },
  { id: 'playback', label: 'Playback', icon: <PlayCircle size={16} /> },
  { id: 'piano', label: 'Piano', icon: <Piano size={16} /> }
];

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState('workspace');

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-transparent border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-3">Product Showcase</h2>
          <p className="text-3xl md:text-4xl font-medium tracking-tight text-white/90 mb-10">Designed for absolute control.</p>
          
          <div className="inline-flex p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab.id ? 'text-white' : 'text-white/50 hover:text-white/80'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-tab-indicator"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon} {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative aspect-video rounded-2xl overflow-hidden premium-surface shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.02, filter: 'blur(4px)' }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 flex items-center justify-center text-white/20 font-mono text-xl"
            >
              {/* High-fidelity placeholder for the mockup */}
              {activeTab === 'workspace' && (
                <div className="w-full h-full bg-[#0B0F17] relative overflow-hidden flex flex-col">
                  {/* Fake UI Header */}
                  <div className="h-10 border-b border-white/5 bg-[#0A0D15] flex items-center px-4">
                     <div className="text-xs text-white/40 tracking-wider">PROJECT: SYNTHWAVE_01</div>
                  </div>
                  {/* Canvas */}
                  <div className="flex-1 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNCkiLz48L3N2Zz4=')] relative">
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-12">
                       <div className="w-32 h-20 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/60">Am9</div>
                       <div className="w-8 h-[1px] bg-white/20"></div>
                       <div className="w-32 h-20 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center text-primary/80 shadow-[0_0_15px_rgba(var(--primary),0.1)]">Fmaj7</div>
                       <div className="w-8 h-[1px] bg-white/20"></div>
                       <div className="w-32 h-20 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/60">G6</div>
                     </div>
                  </div>
                </div>
              )}
              {activeTab === 'inspector' && (
                <div className="w-full h-full bg-[#0B0F17] flex">
                  <div className="flex-1 bg-black opacity-50" />
                  <div className="w-80 premium-surface border-y-0 border-r-0 p-6 flex flex-col gap-6">
                    <div>
                      <div className="text-sm text-white/60 mb-2">Chord Type</div>
                      <div className="h-10 bg-white/5 border border-white/10 rounded-md flex items-center px-3 text-sm text-white">Major 7th</div>
                    </div>
                    <div>
                      <div className="text-sm text-white/60 mb-2">Inversion</div>
                      <div className="flex gap-2">
                        <div className="flex-1 h-8 bg-primary/20 border border-primary/30 rounded text-xs flex items-center justify-center text-primary">Root</div>
                        <div className="flex-1 h-8 bg-white/5 border border-white/10 rounded text-xs flex items-center justify-center text-white/50">1st</div>
                        <div className="flex-1 h-8 bg-white/5 border border-white/10 rounded text-xs flex items-center justify-center text-white/50">2nd</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-white/60 mb-2">Velocity</div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-primary" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'playback' && (
                <div className="w-full h-full bg-[#0B0F17] flex items-center justify-center relative">
                  <div className="w-3/4 max-w-2xl premium-surface rounded-2xl p-8">
                    <div className="flex justify-between items-center mb-8">
                      <div className="text-2xl font-light text-white">00:14<span className="text-white/30">.240</span></div>
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50">|◀</div>
                        <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">▶</div>
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50">▶|</div>
                      </div>
                    </div>
                    {/* Fake timeline */}
                    <div className="h-16 flex gap-1 items-end">
                      {Array.from({length: 40}).map((_, i) => (
                        <div key={i} className="flex-1 bg-primary/40 rounded-t-sm" style={{ height: `${Math.random() * 100}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'piano' && (
                <div className="w-full h-full bg-[#0B0F17] flex items-center justify-center">
                  <div className="flex premium-surface p-2 rounded-xl">
                    {/* Fake Piano Keys */}
                    {Array.from({length: 14}).map((_, i) => (
                      <div key={i} className="relative w-10 h-40 bg-white/90 border border-black/20 rounded-b-md mx-0.5 z-0 flex justify-center pb-4 items-end">
                        {/* Selected notes highlighting */}
                        {[2, 4, 7].includes(i) && <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.8)]" />}
                        {/* Black keys */}
                        {![2, 6, 9, 13].includes(i) && i !== 13 && (
                          <div className="absolute top-0 right-[-12px] w-5 h-24 bg-[#1a1a20] rounded-b-sm z-10 shadow-md" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
