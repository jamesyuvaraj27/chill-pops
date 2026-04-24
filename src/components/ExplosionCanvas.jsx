import { useEffect, useRef } from 'react';

// Particle class for ice cream explosion
class Particle {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset(true);
  }

  reset(initial = false) {
    const { width, height } = this.canvas;
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : height + 50;
    this.baseX = this.x;
    this.baseY = this.y;
    this.size = Math.random() * 18 + 6;
    this.emoji = ['🍦', '🍧', '🍨', '🌸', '💗', '✨', '🍓', '🥭', '🍋', '🫐'][
      Math.floor(Math.random() * 10)
    ];
    this.speedX = (Math.random() - 0.5) * 1.5;
    this.speedY = -(Math.random() * 1.5 + 0.5);
    this.alpha = Math.random() * 0.5 + 0.3;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.03;
    this.oscillateAmp = Math.random() * 30 + 10;
    this.oscillateSpeed = Math.random() * 0.01 + 0.005;
    this.offset = Math.random() * Math.PI * 2;
    this.life = 0;
    this.maxLife = Math.random() * 300 + 150;
    this.exploded = false;
    this.explodeX = 0;
    this.explodeY = 0;
    this.explodeVX = 0;
    this.explodeVY = 0;
    this.reassembling = false;
    this.targetX = this.baseX;
    this.targetY = this.baseY;
  }

  update(scrollProgress, time) {
    this.life++;
    if (this.life > this.maxLife) {
      this.reset();
      return;
    }

    const explodeThreshold = 0.3;
    const reassembleThreshold = 0.7;

    if (scrollProgress > explodeThreshold && scrollProgress < reassembleThreshold) {
      if (!this.exploded) {
        this.exploded = true;
        this.explodeX = this.x;
        this.explodeY = this.y;
        const angle = Math.random() * Math.PI * 2;
        const force = Math.random() * 8 + 4;
        this.explodeVX = Math.cos(angle) * force * scrollProgress * 3;
        this.explodeVY = Math.sin(angle) * force * scrollProgress * 3;
      }
      this.x = this.explodeX + this.explodeVX * ((scrollProgress - explodeThreshold) * 10);
      this.y = this.explodeY + this.explodeVY * ((scrollProgress - explodeThreshold) * 10);
      this.alpha = 0.6 + Math.sin(time * 0.05 + this.offset) * 0.2;
    } else if (scrollProgress >= reassembleThreshold) {
      this.exploded = false;
      const t = (scrollProgress - reassembleThreshold) / (1 - reassembleThreshold);
      this.x += (this.baseX - this.x) * Math.min(t * 0.15, 0.12);
      this.y += (this.baseY - this.y) * Math.min(t * 0.15, 0.12);
      this.alpha = 0.3 + Math.sin(time * 0.05 + this.offset) * 0.15;
    } else {
      this.exploded = false;
      this.x += this.speedX + Math.sin(time * this.oscillateSpeed + this.offset) * 0.5;
      this.y += this.speedY;
      this.baseX = this.x;
      this.baseY = this.y;
      this.alpha = 0.25 + Math.sin(time * 0.03 + this.offset) * 0.1;
    }

    this.rotation += this.rotSpeed;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.font = `${this.size}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.emoji, 0, 0);
    ctx.restore();
  }
}

// Blob shapes for liquid feel
class Blob {
  constructor(canvas, index) {
    this.canvas = canvas;
    this.index = index;
    this.reset();
  }

  reset() {
    const { width, height } = this.canvas;
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.radius = Math.random() * 200 + 80;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = (Math.random() - 0.5) * 0.6;
    this.hue = Math.random() > 0.5 ? 348 : 330; // pink hues
    this.alpha = 0.04 + Math.random() * 0.04;
    this.pulsate = Math.random() * Math.PI * 2;
    this.pulsateSpeed = Math.random() * 0.015 + 0.005;
  }

  update(time) {
    this.x += this.vx;
    this.y += this.vy;
    this.pulsate += this.pulsateSpeed;

    if (this.x < -this.radius) this.x = this.canvas.width + this.radius;
    if (this.x > this.canvas.width + this.radius) this.x = -this.radius;
    if (this.y < -this.radius) this.y = this.canvas.height + this.radius;
    if (this.y > this.canvas.height + this.radius) this.y = -this.radius;
  }

  draw(ctx) {
    const r = this.radius + Math.sin(this.pulsate) * 20;
    const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, r);
    grd.addColorStop(0, `hsla(${this.hue}, 100%, 70%, ${this.alpha * 2})`);
    grd.addColorStop(1, `hsla(${this.hue}, 100%, 70%, 0)`);
    ctx.beginPath();
    ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();
  }
}

export default function ExplosionCanvas() {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    particles: [],
    blobs: [],
    scrollProgress: 0,
    time: 0,
    animId: null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const state = stateRef.current;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Init particles
    const PARTICLE_COUNT = Math.min(40, Math.floor(window.innerWidth / 25));
    state.particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(canvas));

    // Init blobs
    state.blobs = Array.from({ length: 8 }, (_, i) => new Blob(canvas, i));

    // Scroll listener
    const handleScroll = () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      state.scrollProgress = totalH > 0 ? window.scrollY / totalH : 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Animation loop
    const loop = () => {
      state.time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw base gradient
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      const sp = state.scrollProgress;
      if (sp < 0.3) {
        grad.addColorStop(0, '#fff0f3');
        grad.addColorStop(1, '#ffe4ec');
      } else if (sp < 0.7) {
        const t = (sp - 0.3) / 0.4;
        grad.addColorStop(0, `rgba(255, ${Math.round(220 - t * 80)}, ${Math.round(230 - t * 80)}, 1)`);
        grad.addColorStop(1, `rgba(255, ${Math.round(228 - t * 100)}, ${Math.round(236 - t * 100)}, 1)`);
      } else {
        grad.addColorStop(0, '#fff0f3');
        grad.addColorStop(1, '#ffe4ec');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw blobs
      state.blobs.forEach(b => { b.update(state.time); b.draw(ctx); });

      // Draw particles
      state.particles.forEach(p => { p.update(state.scrollProgress, state.time); p.draw(ctx); });

      state.animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(state.animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="explosion-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
