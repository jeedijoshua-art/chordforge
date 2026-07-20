import { Link } from 'react-router';
import { Music } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-4 right-4 md:left-12 md:right-12 z-50 flex items-center justify-between px-6 py-4 premium-surface shadow-floating transition-all duration-300">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#182350] to-primary/20 border border-primary/30 shadow-[0_0_15px_rgba(var(--primary),0.2)]">
          <Music size={15} className="text-primary" />
        </div>
        <span className="font-semibold text-lg tracking-tight text-foreground">ChordForge</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        {['Features', 'Workflow', 'Pricing', 'Documentation'].map(l => (
          <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            {l}
          </a>
        ))}
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-sm font-medium px-4 py-2 text-muted-foreground hover:text-foreground transition-colors">
          Login
        </button>
        <Link to="/workspace" className="text-sm px-5 py-2 rounded-full font-medium premium-button-primary hover:scale-[1.02] active:scale-[0.98] transition-all">
          Start Composing
        </Link>
      </div>
    </nav>
  );
}
