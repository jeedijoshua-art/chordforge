import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 px-6 md:px-12 bg-transparent relative overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white mb-6">
          Start Building Better<br />Progressions Today.
        </h2>
        <p className="text-lg md:text-xl text-white/50 mb-10 max-w-2xl mx-auto">
          Create professional chord progressions in minutes using ChordForge's visual composition workspace.
        </p>
        
        <Link to="/workspace" className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full font-medium text-lg bg-foreground text-background hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)] transition-all">
          Launch Workspace <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
}
