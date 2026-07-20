import TopNavigation from '../../components/layout/TopNavigation';
import HarmonyEngine from '../../components/layout/HarmonyEngine';
import CompositionCanvas from '../../components/canvas/CompositionCanvas';
import RightInspector from '../../components/layout/RightInspector';
import PlaybackDock from '../../components/layout/PlaybackDock';

export default function Workspace() {
  return (
    <div className="h-screen flex flex-col bg-transparent text-foreground font-sans overflow-hidden selection:bg-primary/30 p-4 gap-4">
      <TopNavigation />
      
      <div className="flex-1 flex overflow-hidden gap-4">
        <HarmonyEngine />
        
        <div className="flex-1 relative">
          <CompositionCanvas />
        </div>
        
        <RightInspector />
      </div>
      
      <PlaybackDock />
    </div>
  );
}
