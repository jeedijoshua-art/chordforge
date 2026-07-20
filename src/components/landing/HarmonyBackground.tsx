import { useEffect, useRef } from 'react';

// Types & Config
interface Point {
  x: number;
  y: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  baseOpacity: number;
}

interface HarmonyNode {
  x: number;
  baseY: number;
  label: string;
  phase: number;
  speed: number;
  glowColor: string;
}

interface TheorySymbol {
  x: number;
  y: number;
  text: string;
  speed: number;
  phase: number;
  baseOpacity: number;
}

const THEORY_TEXTS = ["C", "D", "E", "F", "G", "A", "B", "1P", "3m", "3M", "5P", "7m", "7M", "9", "11", "13", "maj7", "m7", "sus4", "add9"];
const HARMONY_LABELS = ["I", "ii", "iii", "IV", "V", "vi", "vii°"];
const GLOW_COLORS = ["147, 51, 234", "59, 130, 246", "6, 182, 212"]; // Purple, Blue, Cyan

export default function HarmonyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrameId: number;
    let mouse = { x: 0, y: 0 };
    let isMouseActive = false;
    let targetMouse = { x: 0, y: 0 };
    let isVisible = true;

    // Elements
    let particles: Particle[] = [];
    let harmonyNodes: HarmonyNode[] = [];
    let theorySymbols: TheorySymbol[] = [];

    const init = () => {
      // Resize handling
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      width = rect.width;
      height = rect.height;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Generate Background Particles (Layer 1)
      particles = Array.from({ length: 150 }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        speed: (Math.random() * 0.1) + 0.02,
        opacity: Math.random(),
        baseOpacity: Math.random() * 0.3 + 0.05
      }));

      // Generate Harmony Nodes (Layer 2 - lines)
      harmonyNodes = Array.from({ length: 6 }).map((_, i) => ({
        x: (width / 6) * i + (Math.random() * 100 - 50),
        baseY: height * 0.4 + (Math.random() * height * 0.3),
        label: HARMONY_LABELS[Math.floor(Math.random() * HARMONY_LABELS.length)],
        phase: Math.random() * Math.PI * 2,
        speed: (Math.random() * 0.0005) + 0.0002,
        glowColor: GLOW_COLORS[Math.floor(Math.random() * GLOW_COLORS.length)]
      }));

      // Generate Theory Symbols (Layer 3)
      theorySymbols = Array.from({ length: 25 }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        text: THEORY_TEXTS[Math.floor(Math.random() * THEORY_TEXTS.length)],
        speed: (Math.random() * 0.15) + 0.05,
        phase: Math.random() * Math.PI * 2,
        baseOpacity: Math.random() * 0.1 + 0.02
      }));
    };

    const drawCurve = (time: number, index: number, yOffset: number, amplitude: number, frequency: number, opacity: number) => {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 20) {
        // Shift x based on parallax mouse
        const pX = x + (targetMouse.x - width/2) * 0.02;
        
        // Sine wave calculations
        const y = height/2 + yOffset + Math.sin(pX * frequency + time * 0.0005 + index) * amplitude;
        
        if (x === 0) ctx.moveTo(pX, y);
        else ctx.lineTo(pX, y);
      }
      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const drawBottomWave = (time: number) => {
      ctx.beginPath();
      for (let x = 0; x <= width; x += 10) {
        const y = height - Math.abs(Math.sin(x * 0.01 + time * 0.001)) * 30 - 20;
        if (x === 0) ctx.moveTo(x, height);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
      ctx.fill();
    };

    const render = (time: number) => {
      if (!isVisible) return;
      
      // Smooth mouse follow
      if (isMouseActive) {
        targetMouse.x += (mouse.x - targetMouse.x) * 0.05;
        targetMouse.y += (mouse.y - targetMouse.y) * 0.05;
      } else {
        targetMouse.x += (width/2 - targetMouse.x) * 0.01;
        targetMouse.y += (height/2 - targetMouse.y) * 0.01;
      }

      ctx.clearRect(0, 0, width, height);

      // Layer 1: Particles
      ctx.fillStyle = '#ffffff';
      particles.forEach(p => {
        // Parallax shift
        const shiftX = (targetMouse.x - width/2) * 0.01;
        const shiftY = (targetMouse.y - height/2) * 0.01;
        
        p.x -= p.speed;
        if (p.x < -10) p.x = width + 10;
        
        // Pulsing opacity
        const currentOpacity = p.baseOpacity + Math.sin(time * 0.001 + p.opacity) * 0.02;
        
        ctx.globalAlpha = Math.max(0, currentOpacity);
        ctx.beginPath();
        ctx.arc(p.x + shiftX, p.y + shiftY, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // Layer 2: Harmony Flow Lines
      drawCurve(time, 0, -50, 100, 0.002, 0.03);
      drawCurve(time, 1, 0, 80, 0.0015, 0.05);
      drawCurve(time, 2, 50, 120, 0.001, 0.02);

      // Layer 2.5: Harmony Nodes
      harmonyNodes.forEach((node, i) => {
        // Calculate organic movement
        const currentY = node.baseY + Math.sin(time * node.speed + node.phase) * 50;
        const currentX = node.x + Math.cos(time * node.speed * 0.5 + node.phase) * 30;
        
        // Parallax
        const shiftX = (targetMouse.x - width/2) * 0.03;
        const shiftY = (targetMouse.y - height/2) * 0.03;
        
        const finalX = currentX + shiftX;
        const finalY = currentY + shiftY;

        // Interaction distance
        const dx = finalX - targetMouse.x;
        const dy = finalY - targetMouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const hoverFactor = Math.max(0, 1 - dist / 300);

        // Ambient radial glow
        const glowRadius = 80 + Math.sin(time * 0.002 + node.phase) * 20 + (hoverFactor * 50);
        const glowOpacity = 0.05 + (hoverFactor * 0.05);
        
        const gradient = ctx.createRadialGradient(finalX, finalY, 0, finalX, finalY, glowRadius);
        gradient.addColorStop(0, `rgba(${node.glowColor}, ${glowOpacity})`);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(finalX, finalY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Node dot
        ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + hoverFactor * 0.6})`;
        ctx.beginPath();
        ctx.arc(finalX, finalY, 2 + hoverFactor * 2, 0, Math.PI * 2);
        ctx.fill();

        // Node Label
        ctx.fillStyle = `rgba(255, 255, 255, ${0.2 + hoverFactor * 0.5})`;
        ctx.font = '12px "Inter", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.label, finalX, finalY - 15);
      });

      // Layer 3: Floating Theory
      theorySymbols.forEach(symbol => {
        symbol.x -= symbol.speed;
        if (symbol.x < -50) {
          symbol.x = width + 50;
          symbol.y = Math.random() * height;
        }

        const shiftX = (targetMouse.x - width/2) * 0.05;
        const shiftY = (targetMouse.y - height/2) * 0.05;
        
        const finalX = symbol.x + shiftX;
        const finalY = symbol.y + shiftY + Math.sin(time * 0.001 + symbol.phase) * 20;

        const currentOpacity = symbol.baseOpacity + Math.sin(time * 0.0005 + symbol.phase) * 0.05;

        ctx.globalAlpha = Math.max(0, currentOpacity);
        ctx.fillStyle = '#ffffff';
        ctx.font = '14px "Inter", monospace';
        
        ctx.save();
        ctx.translate(finalX, finalY);
        ctx.rotate(Math.sin(time * 0.0005 + symbol.phase) * 0.05); // Subtle rotation
        ctx.fillText(symbol.text, 0, 0);
        ctx.restore();
      });
      ctx.globalAlpha = 1.0;

      // Bottom Equalizer/Waveform
      drawBottomWave(time);

      animationFrameId = requestAnimationFrame(render);
    };

    init();
    render(0);

    // Event Listeners
    const handleResize = () => {
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      isMouseActive = true;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      isMouseActive = false;
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        render(performance.now());
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 z-0 pointer-events-none"
      style={{ background: 'linear-gradient(to bottom, #09090B, #0A0B14)' }}
    />
  );
}
