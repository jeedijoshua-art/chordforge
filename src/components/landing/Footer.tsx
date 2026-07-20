import { Music, Github, Twitter, Disc as Discord } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 bg-transparent border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-black/50 border border-white/10">
            <Music size={14} className="text-white" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-white">ChordForge</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-sm font-medium text-white/50">
          <a href="#" className="hover:text-white transition-colors">Documentation</a>
          <a href="#" className="hover:text-white transition-colors">Roadmap</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
        </div>

        <div className="flex items-center gap-4 text-white/40">
          <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
          <a href="#" className="hover:text-white transition-colors"><Discord size={18} /></a>
          <a href="#" className="hover:text-white transition-colors"><Github size={18} /></a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex items-center justify-center text-xs text-white/30">
        © {new Date().getFullYear()} ChordForge. All rights reserved.
      </div>
    </footer>
  );
}
