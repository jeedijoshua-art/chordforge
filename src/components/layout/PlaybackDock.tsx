import { Play, Pause, Square, Repeat, Circle, Activity, Volume2, ChevronDown, Music } from 'lucide-react';
import { useChordStore } from '../../store/useChordStore';
import { PlaybackEngine } from '../../engine/PlaybackEngine';
import { TransportEngine } from '../../engine/TransportEngine';
import { useEffect } from 'react';
import { motion } from 'motion/react';

const TIME_SIGNATURES = [
  "2/4", "3/4", "4/4", "5/4", "6/4", "7/4",
  "2/8", "3/8", "5/8", "6/8", "7/8", "9/8", "11/8", "12/8", "13/8"
];

const GRID_RESOLUTIONS = [
  "1 Bar", "1/2", "1/4", "1/8", "1/16", "1/32", "1/64", "Triplet", "Swing"
];

export default function PlaybackDock() {
  const { 
    isPlaying, isPaused, loopEnabled, 
    bpm, timeSignature, gridResolution, volume, 
    metronomeEnabled, metronomeAccentFirstBeat, metronomeVolume,
    rootKey, scale,
    setBpm, setTimeSignature, setVolume, setGridResolution,
    toggleMetronome,
    nodes, edges, currentBeat, currentMeasure 
  } = useChordStore();
  
  useEffect(() => {
    PlaybackEngine.setVolume(volume);
  }, []);

  const handlePlayPause = () => {
    if (isPlaying && !isPaused) {
      PlaybackEngine.pause();
    } else if (isPlaying && isPaused) {
      PlaybackEngine.resume();
    } else {
      PlaybackEngine.playProgression(nodes, edges);
    }
  };

  const handleStop = () => {
    PlaybackEngine.stop();
  };

  const handleLoop = () => {
    useChordStore.getState().toggleLoop();
    PlaybackEngine.toggleLoop();
  };

  const handleTimeSignatureChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const ts = e.target.value;
    setTimeSignature(ts);
    TransportEngine.setTimeSignature(ts);
    TransportEngine.updateMetronome(metronomeEnabled, metronomeAccentFirstBeat, metronomeVolume);
  };

  const handleBpmChange = (newBpm: number) => {
    const clamped = Math.max(60, Math.min(240, newBpm));
    setBpm(clamped);
    TransportEngine.setTempo(clamped);
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    PlaybackEngine.setVolume(newVol);
  };

  const handleMetronomeToggle = () => {
    toggleMetronome();
    TransportEngine.updateMetronome(!metronomeEnabled, metronomeAccentFirstBeat, metronomeVolume);
  };

  const positionStr = `${String(currentMeasure).padStart(3, '0')} : ${String(currentBeat).padStart(2, '0')}`;

  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      className="h-20 premium-surface flex items-center justify-between px-6 z-50 sticky bottom-0"
    >
      {/* LEFT: Main Transport Controls */}
      <div className="flex items-center gap-2">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`p-3 rounded-lg transition-colors ${loopEnabled ? 'text-primary bg-primary/20 shadow-[0_0_12px_rgba(120,185,255,0.2)]' : 'text-muted-foreground hover:text-foreground hover:bg-[rgba(255,255,255,0.05)]'}`}
          onClick={handleLoop}
          title="Loop"
        >
          <Repeat size={18} />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 text-muted-foreground hover:text-foreground hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors"
          onClick={handleStop}
          title="Stop"
        >
          <Square size={16} fill="currentColor" />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-12 h-12 ml-2 rounded-full flex items-center justify-center transition-colors shadow-md ${(isPlaying && !isPaused) ? 'bg-primary text-background shadow-[0_0_20px_rgba(120,185,255,0.6)]' : 'bg-[rgba(255,255,255,0.1)] text-foreground hover:bg-[rgba(255,255,255,0.15)]'}`}
          onClick={handlePlayPause}
          title="Play / Pause"
        >
          {(isPlaying && !isPaused) ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
        </motion.button>
        <button 
          className="p-3 ml-2 text-destructive/40 cursor-not-allowed rounded-lg"
          title="Record (Disabled)"
          disabled
        >
          <Circle size={18} fill="currentColor" />
        </button>
      </div>

      {/* CENTER: Project Tempo & Grid Info */}
      <div className="flex items-center gap-4 bg-[rgba(10,14,24,0.4)] border border-[rgba(255,255,255,0.04)] rounded-xl p-2 shadow-inner">
        {/* Metronome */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`p-2 flex flex-col items-center justify-center w-12 h-10 rounded-lg transition-colors ${metronomeEnabled ? 'bg-primary/20 text-primary shadow-[0_0_12px_rgba(120,185,255,0.2)]' : 'bg-transparent text-muted-foreground hover:bg-[rgba(255,255,255,0.05)]'}`}
          onClick={handleMetronomeToggle}
          title="Metronome"
        >
          <Activity size={16} className="mb-0.5" />
        </motion.button>

        <div className="w-px h-8 bg-border" />

        {/* Position Display */}
        <div className="flex flex-col items-center justify-center w-24">
          <span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase mb-1">Position</span>
          <span className="font-mono text-sm font-semibold text-primary tracking-wider">{positionStr}</span>
        </div>

        <div className="w-px h-8 bg-border" />

        {/* BPM */}
        <div className="flex flex-col items-center justify-center">
          <span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase mb-1">Tempo</span>
          <div className="flex items-center gap-1 group">
            <input 
              type="number"
              min={60}
              max={240}
              className="w-12 bg-transparent text-sm font-mono font-semibold text-center outline-none text-foreground appearance-none [&::-webkit-inner-spin-button]:appearance-none focus:text-primary transition-colors"
              value={bpm}
              onChange={(e) => handleBpmChange(Number(e.target.value))}
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp') handleBpmChange(bpm + 1);
                if (e.key === 'ArrowDown') handleBpmChange(bpm - 1);
              }}
              onWheel={(e) => {
                const delta = e.deltaY > 0 ? -1 : 1;
                handleBpmChange(bpm + delta);
              }}
            />
          </div>
        </div>

        <div className="w-px h-8 bg-border" />

        {/* Time Signature */}
        <div className="flex flex-col items-start justify-center relative group w-16">
          <span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase mb-1">Sig</span>
          <select 
            className="w-full bg-transparent text-sm font-mono font-semibold text-foreground outline-none appearance-none cursor-pointer focus:text-primary transition-colors"
            value={timeSignature}
            onChange={handleTimeSignatureChange}
          >
            {TIME_SIGNATURES.map(ts => (
              <option key={ts} value={ts} className="bg-[#10141F] text-foreground font-sans">{ts}</option>
            ))}
          </select>
          <ChevronDown size={10} className="absolute right-0 bottom-1 text-muted-foreground pointer-events-none" />
        </div>

        <div className="w-px h-8 bg-border" />

        {/* Grid Resolution */}
        <div className="flex flex-col items-start justify-center relative group w-20">
          <span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase mb-1">Grid</span>
          <select 
            className="w-full bg-transparent text-sm font-mono font-semibold text-foreground outline-none appearance-none cursor-pointer focus:text-primary transition-colors"
            value={gridResolution}
            onChange={(e) => setGridResolution(e.target.value)}
          >
            {GRID_RESOLUTIONS.map(res => (
              <option key={res} value={res} className="bg-[#10141F] text-foreground font-sans">{res}</option>
            ))}
          </select>
          <ChevronDown size={10} className="absolute right-0 bottom-1 text-muted-foreground pointer-events-none" />
        </div>

        <div className="w-px h-8 bg-border" />

        {/* Key / Scale */}
        <div className="flex flex-col items-center justify-center w-24 pr-2">
          <span className="text-[9px] font-bold tracking-widest text-muted-foreground uppercase mb-1">Key</span>
          <div className="flex items-center gap-1.5">
            <Music size={12} className="text-primary" />
            <span className="text-sm font-semibold text-foreground truncate max-w-[60px]">{rootKey} {scale.substring(0, 3)}</span>
          </div>
        </div>
      </div>

      {/* RIGHT: Master Volume */}
      <div className="flex items-center gap-3">
        <Volume2 size={16} className="text-muted-foreground" />
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={volume}
          onChange={(e) => handleVolumeChange(Number(e.target.value))}
          className="w-32"
        />
      </div>
    </motion.div>
  );
}

