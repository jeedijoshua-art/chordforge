import { useEffect, useRef } from 'react';

// --- DATA ---
const CHORD_NODES = ['Cmaj7', 'Dm7', 'G7', 'Am7', 'Fmaj7', 'Bbmaj7', 'Em7', 'Cm7', 'D7', 'Fmmaj7'];
const THEORY_LABELS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°', 'maj7', 'm7', 'sus2', 'sus4', 'add9', '9', '11', '13', 'dim', 'aug', '1P', '3m', '3M', '5P', '7m', '7M'];

const COLORS = {
  deepBlack: '#05060A',
  darkNavy: '#0B0F17',
  midNightBlue: '#0D1020',
  electricBlue: '#182350',
  powderBlue: '#AFD2FA',
  indigo: '#6E78FF',
  purple: '#8B5CF6',
  cyan: '#00D9FF',
  whiteSoft: '#FEFAEF',
};

// --- UTILS ---
const random = (min: number, max: number) => Math.random() * (max - min) + min;
const distanceSq = (x1: number, y1: number, x2: number, y2: number) => (x2 - x1) ** 2 + (y2 - y1) ** 2;
const hexToRgba = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

// --- CLASSES ---

class Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  text: string;
  baseRadius: number;
  radius: number;

  constructor(w: number, h: number) {
    this.x = random(0, w);
    this.y = random(0, h);
    this.vx = random(-0.15, 0.15);
    this.vy = random(-0.15, 0.15);
    this.text = CHORD_NODES[Math.floor(random(0, CHORD_NODES.length))];
    this.baseRadius = random(2, 4);
    this.radius = this.baseRadius;
  }

  update(w: number, h: number, mouseX: number, mouseY: number) {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > w) this.vx *= -1;
    if (this.y < 0 || this.y > h) this.vy *= -1;

    // Mouse interaction
    const distSq = distanceSq(this.x, this.y, mouseX, mouseY);
    if (distSq < 20000) {
      this.radius = this.baseRadius + (1 - distSq / 20000) * 3;
    } else {
      this.radius = this.baseRadius;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    // Inner core
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(COLORS.whiteSoft, 0.8);
    ctx.fill();

    // Soft bloom
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius * 3, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(COLORS.powderBlue, 0.2);
    ctx.fill();
    
    // Label
    ctx.font = `10px "Inter", sans-serif`;
    ctx.fillStyle = hexToRgba(COLORS.powderBlue, 0.6);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(this.text, this.x, this.y + this.radius * 4);
  }
}

class ConnectionPulse {
  progress: number;
  speed: number;
  active: boolean;
  nodeA: Node | null;
  nodeB: Node | null;

  constructor() {
    this.progress = 0;
    this.speed = 0;
    this.active = false;
    this.nodeA = null;
    this.nodeB = null;
  }

  spawn(nodeA: Node, nodeB: Node) {
    this.nodeA = nodeA;
    this.nodeB = nodeB;
    this.progress = 0;
    this.speed = random(0.002, 0.005);
    this.active = true;
  }

  update(mouseX: number, mouseY: number) {
    if (!this.active || !this.nodeA || !this.nodeB) return;

    let currentSpeed = this.speed;
    
    // Speed up if near mouse
    const currentX = this.nodeA.x + (this.nodeB.x - this.nodeA.x) * this.progress;
    const currentY = this.nodeA.y + (this.nodeB.y - this.nodeA.y) * this.progress;
    if (distanceSq(currentX, currentY, mouseX, mouseY) < 30000) {
      currentSpeed *= 2.5;
    }

    this.progress += currentSpeed;
    if (this.progress >= 1) {
      this.active = false;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (!this.active || !this.nodeA || !this.nodeB) return;

    const x = this.nodeA.x + (this.nodeB.x - this.nodeA.x) * this.progress;
    const y = this.nodeA.y + (this.nodeB.y - this.nodeA.y) * this.progress;

    ctx.beginPath();
    ctx.arc(x, y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.cyan;
    ctx.shadowBlur = 10;
    ctx.shadowColor = COLORS.cyan;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

class Label {
  x: number;
  y: number;
  text: string;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  life: number;
  maxLife: number;
  scale: number;

  constructor(w: number, h: number) {
    this.x = random(0, w);
    this.y = random(0, h);
    this.text = THEORY_LABELS[Math.floor(random(0, THEORY_LABELS.length))];
    this.vx = random(-0.1, 0.1);
    this.vy = random(-0.1, 0.1);
    this.rot = random(0, Math.PI * 2);
    this.vRot = random(-0.005, 0.005);
    this.maxLife = random(600, 1500);
    this.life = this.maxLife;
    this.scale = random(0.8, 1.5);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.rot += this.vRot;
    this.life--;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const fade = Math.sin((this.life / this.maxLife) * Math.PI); 
    const alpha = fade * 0.15; // Max 15% opacity

    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.font = `${14 * this.scale}px "Inter", sans-serif`;
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.text, 0, 0);
    ctx.restore();
  }
}

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;

  constructor(w: number, h: number) {
    this.x = random(0, w);
    this.y = random(0, h);
    this.vx = random(-0.05, 0.05);
    this.vy = random(-0.05, 0.05);
    this.size = random(0.2, 1.2);
  }

  update(w: number, h: number) {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = w;
    if (this.x > w) this.x = 0;
    if (this.y < 0) this.y = h;
    if (this.y > h) this.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(COLORS.whiteSoft, 0.15);
    ctx.fill();
  }
}

export default function HarmonyNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let isVisible = true;
    
    let mouseX = -1000;
    let mouseY = -1000;

    let nodes: Node[] = [];
    let pulses: ConnectionPulse[] = [];
    let labels: Label[] = [];
    let particles: Particle[] = [];

    const init = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      const isMobile = width < 768;
      
      const numNodes = isMobile ? 30 : 60;
      const numLabels = isMobile ? 8 : 15;
      const numParticles = isMobile ? 50 : 150;
      const maxPulses = isMobile ? 20 : 40;

      nodes = Array.from({ length: numNodes }, () => new Node(width, height));
      labels = Array.from({ length: numLabels }, () => new Label(width, height));
      particles = Array.from({ length: numParticles }, () => new Particle(width, height));
      pulses = Array.from({ length: maxPulses }, () => new ConnectionPulse());
    };

    const drawBackground = () => {
      // Base Gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, COLORS.deepBlack);
      gradient.addColorStop(0.5, COLORS.darkNavy);
      gradient.addColorStop(1, COLORS.midNightBlue);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Ambient Glows
      ctx.globalCompositeOperation = 'screen';
      
      const drawGlow = (x: number, y: number, r: number, color: string) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      };

      const time = Date.now() * 0.0002;
      drawGlow(width * 0.3 + Math.sin(time) * 100, height * 0.4 + Math.cos(time) * 50, width * 0.5, hexToRgba(COLORS.electricBlue, 0.05));
      drawGlow(width * 0.7 + Math.cos(time * 0.8) * 150, height * 0.6 + Math.sin(time * 0.8) * 100, width * 0.6, hexToRgba(COLORS.purple, 0.04));
      drawGlow(width * 0.5 + Math.sin(time * 1.2) * 80, height * 0.2 + Math.cos(time * 1.2) * 80, width * 0.4, hexToRgba(COLORS.cyan, 0.03));
      
      ctx.globalCompositeOperation = 'source-over';
    };

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      drawBackground();

      // Update & Draw Particles (Depth)
      particles.forEach(p => {
        p.update(width, height);
        p.draw(ctx);
      });

      // Update Nodes & Draw Connections
      nodes.forEach(n => n.update(width, height, mouseX, mouseY));

      const connectionDist = 25000;
      
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const distSq = dx * dx + dy * dy;
          
          if (distSq < connectionDist) {
            let opacity = (1 - distSq / connectionDist) * 0.3;
            
            // Mouse proximity glow
            const midX = (nodes[i].x + nodes[j].x) / 2;
            const midY = (nodes[i].y + nodes[j].y) / 2;
            if (distanceSq(midX, midY, mouseX, mouseY) < 40000) {
              opacity = Math.min(opacity * 2.5, 0.6);
            }

            // Connection Lines (Bezier curve for organic feel)
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            // Control point slightly offset for curve
            const cpX = midX + dy * 0.2;
            const cpY = midY - dx * 0.2;
            ctx.quadraticCurveTo(cpX, cpY, nodes[j].x, nodes[j].y);
            
            const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
            grad.addColorStop(0, hexToRgba(COLORS.powderBlue, opacity));
            grad.addColorStop(1, hexToRgba(COLORS.purple, opacity));
            
            ctx.strokeStyle = grad;
            ctx.stroke();

            // Randomly spawn pulses on active connections
            if (Math.random() < 0.005) {
              const inactivePulse = pulses.find(p => !p.active);
              if (inactivePulse) {
                inactivePulse.spawn(nodes[i], nodes[j]);
              }
            }
          }
        }
      }

      // Update & Draw Pulses
      pulses.forEach(p => {
        p.update(mouseX, mouseY);
        p.draw(ctx);
      });

      // Draw Nodes
      nodes.forEach(n => n.draw(ctx));

      // Update & Draw Labels
      labels.forEach((label, index) => {
        label.update();
        label.draw(ctx);
        if (label.life <= 0) {
          labels[index] = new Label(width, height);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    init();
    animationFrameId = requestAnimationFrame(render);

    const handleResize = () => init();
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
    <div className="fixed inset-0 z-[-1] pointer-events-none w-full h-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}
