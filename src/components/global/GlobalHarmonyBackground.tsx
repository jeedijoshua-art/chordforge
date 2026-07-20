import { useEffect, useRef } from 'react';

// Layer 4 Theory Labels
const THEORY_LABELS = [
  "I", "ii", "iii", "IV", "V7", "vi", "vii°",
  "maj7", "m7", "sus2", "sus4", "add9", "9", "11", "13", "dim", "aug"
];

// Helper to get random number in range
const random = (min: number, max: number) => Math.random() * (max - min) + min;

class FlowParticle {
  x: number;
  y: number;
  curveOffset: number;
  speed: number;
  size: number;
  phase: number;
  baseY: number;
  amplitude: number;
  frequency: number;

  constructor(width: number, height: number) {
    this.x = random(0, width);
    this.baseY = random(0, height);
    this.y = this.baseY;
    this.curveOffset = random(0, Math.PI * 2);
    this.speed = random(0.2, 0.6);
    this.size = random(0.8, 2);
    this.phase = random(0, Math.PI * 2);
    this.amplitude = random(20, 100);
    this.frequency = random(0.001, 0.003);
  }

  update(width: number, height: number, time: number, mouseX: number, mouseY: number) {
    // Flow along smooth curves
    this.x -= this.speed;
    if (this.x < -10) {
      this.x = width + 10;
      this.baseY = random(0, height);
    }

    // Bezier-like flow using sine waves
    this.y = this.baseY + Math.sin(this.x * this.frequency + time * 0.0005 + this.curveOffset) * this.amplitude;

    // Mouse interaction - very subtle repel
    if (mouseX > 0 && mouseY > 0) {
      const dx = this.x - mouseX;
      const dy = this.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        this.y += (dy / dist) * force * 0.5;
        this.x += (dx / dist) * force * 0.5;
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    // Subtle glow instead of hard fill
    ctx.fillStyle = `rgba(120, 185, 255, 0.25)`; 
    ctx.shadowColor = `rgba(120, 185, 255, 0.4)`;
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.shadowBlur = 0; // reset
  }

}

class FloatingLabel {
  x: number;
  y: number;
  text: string;
  speedY: number;
  speedX: number;
  life: number;
  maxLife: number;
  scale: number;

  constructor(width: number, height: number) {
    this.x = random(0, width);
    this.y = random(0, height);
    this.text = THEORY_LABELS[Math.floor(random(0, THEORY_LABELS.length))];
    this.speedY = random(-0.2, -0.5); // Drift upwards slowly
    this.speedX = random(-0.2, 0.2);
    this.maxLife = random(500, 1000);
    this.life = this.maxLife;
    this.scale = random(0.8, 1.2);
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life--;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const fade = Math.sin((this.life / this.maxLife) * Math.PI); // 0 -> 1 -> 0 fade
    ctx.font = `${14 * this.scale}px "Inter", sans-serif`;
    ctx.fillStyle = `rgba(255, 255, 255, ${fade * 0.08})`; // Max opacity < 10%
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.text, this.x, this.y);
  }
}

class RadialLight {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  color: string;
  phase: number;
  speed: number;

  constructor(x: number, y: number, radius: number, color: string) {
    this.baseX = x;
    this.baseY = y;
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.phase = random(0, Math.PI * 2);
    this.speed = random(0.0002, 0.0005); // Extremely slow
  }

  update(time: number, width: number, height: number) {
    // Float slowly in a Lissajous curve
    this.x = this.baseX + Math.sin(time * this.speed + this.phase) * (width * 0.2);
    this.y = this.baseY + Math.cos(time * (this.speed * 1.1) + this.phase) * (height * 0.2);
  }

  draw(ctx: CanvasRenderingContext2D) {
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
    gradient.addColorStop(0, this.color);
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  }
}

export default function GlobalHarmonyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }); // Alpha false for performance, we paint background
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;
    let isVisible = true;

    let mouseX = -1000;
    let mouseY = -1000;

    let particles: FlowParticle[] = [];
    let labels: FloatingLabel[] = [];
    let lights: RadialLight[] = [];

    const init = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      const isMobile = width < 768;
      const numParticles = isMobile ? 80 : 250;
      const numLabels = isMobile ? 8 : 20;

      particles = Array.from({ length: numParticles }, () => new FlowParticle(width, height));
      labels = Array.from({ length: numLabels }, () => new FloatingLabel(width, height));

      // Layer 2: Radial Lights
      lights = [
        new RadialLight(width * 0.3, height * 0.4, Math.max(width, height) * 0.6, 'rgba(120, 185, 255, 0.04)'), // Subtle primary
        new RadialLight(width * 0.7, height * 0.6, Math.max(width, height) * 0.5, 'rgba(105, 226, 255, 0.03)'), // Subtle secondary
        new RadialLight(width * 0.5, height * 0.2, Math.max(width, height) * 0.4, 'rgba(243, 201, 105, 0.02)') // Subtle premium accent
      ];

    };

    const drawBackground = () => {
      // Layer 1: Deep midnight gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, '#07080D');
      gradient.addColorStop(0.5, '#0A0D18');
      gradient.addColorStop(1, '#10141F');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

    };

    const drawWaveMotion = (time: number) => {
      // Layer 5: Very subtle musical wave motion
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const yOffset = height * 0.3 + (i * height * 0.2);
        for (let x = 0; x < width; x += 20) {
          const y = yOffset + Math.sin(x * 0.002 + time * 0.0005 + i) * 100;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(120, 185, 255, ${0.005 + (i * 0.003)})`;
        ctx.stroke();
      }
    };

    const render = (timestamp: number) => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      time = timestamp;
      drawBackground();

      // Update & Draw Lights
      ctx.globalCompositeOperation = 'screen';
      lights.forEach(light => {
        light.update(time, width, height);
        light.draw(ctx);
      });
      ctx.globalCompositeOperation = 'source-over';

      drawWaveMotion(time);

      // Connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 15000) { // Connect if close
            const opacity = (1 - distSq / 15000) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(120, 185, 255, ${opacity * 0.6})`;
            ctx.stroke();
          }
        }
      }

      // Update & Draw Particles
      particles.forEach(p => {
        p.update(width, height, time, mouseX, mouseY);
        p.draw(ctx);
      });

      // Update & Draw Labels
      labels.forEach((label, index) => {
        label.update();
        label.draw(ctx);
        if (label.life <= 0) {
          labels[index] = new FloatingLabel(width, height);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    init();
    animationFrameId = requestAnimationFrame(render);

    const handleResize = () => {
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none w-full h-full bg-[#07080D]">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
