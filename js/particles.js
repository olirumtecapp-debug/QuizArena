/**
 * Quiz Arena - Canvas Particles & Confetti Engine
 */

class ParticleEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.animationFrame = null;
    this.colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#FCD34D'];
  }

  init() {
    this.canvas = document.getElementById('particle-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createConfetti(x = window.innerWidth / 2, y = window.innerHeight / 3, count = 70) {
    if (!this.ctx) this.init();
    if (!this.ctx) return;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const speed = 4 + Math.random() * 9;
      this.particles.push({
        type: 'confetti',
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 6 + Math.random() * 8,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        alpha: 1,
        gravity: 0.18,
        drag: 0.98,
        shape: Math.random() > 0.4 ? 'rect' : 'circle'
      });
    }

    if (!this.animationFrame) {
      this.animate();
    }
  }

  createCoinBurst(startX, startY, targetX, targetY, count = 12) {
    if (!this.ctx) this.init();
    if (!this.ctx) return;

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const spreadSpeed = 3 + Math.random() * 6;
      this.particles.push({
        type: 'coin',
        x: startX,
        y: startY,
        vx: Math.cos(angle) * spreadSpeed,
        vy: Math.sin(angle) * spreadSpeed - 2,
        targetX: targetX,
        targetY: targetY,
        size: 10 + Math.random() * 4,
        color: '#F59E0B',
        alpha: 1,
        life: 0,
        maxLife: 45 + Math.random() * 20,
        homingStart: 15 + Math.random() * 10
      });
    }

    if (!this.animationFrame) {
      this.animate();
    }
  }

  createComboSparks(x, y, comboLevel = 2) {
    if (!this.ctx) this.init();
    if (!this.ctx) return;

    const count = 15 + comboLevel * 8;
    const sparkColors = ['#F59E0B', '#EF4444', '#FCD34D', '#FFFBEB'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const speed = 2 + Math.random() * (4 + comboLevel * 1.5);
      this.particles.push({
        type: 'spark',
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 3 + Math.random() * 4,
        color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
        alpha: 1,
        decay: 0.035 + Math.random() * 0.025
      });
    }

    if (!this.animationFrame) {
      this.animate();
    }
  }

  showFloatingText(text, x, y, color = '#10B981', size = '20px') {
    const el = document.createElement('div');
    el.className = 'floating-toast-text';
    el.innerText = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = color;
    el.style.fontSize = size;
    document.body.appendChild(el);

    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 1200);
  }

  animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      if (p.type === 'confetti') {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.rotation += p.rotSpeed;
        p.alpha -= 0.008;

        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.globalAlpha = Math.max(0, p.alpha);
        this.ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          this.ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          this.ctx.fill();
        }
        this.ctx.restore();

        if (p.alpha <= 0 || p.y > this.canvas.height + 50) {
          this.particles.splice(i, 1);
        }
      } else if (p.type === 'coin') {
        p.life++;
        if (p.life > p.homingStart && p.targetX !== undefined) {
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;
          p.vx += dx * 0.08;
          p.vy += dy * 0.08;
          p.vx *= 0.85;
          p.vy *= 0.85;
        } else {
          p.vy += 0.2;
        }
        p.x += p.vx;
        p.y += p.vy;

        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
        this.ctx.fillStyle = '#F59E0B';
        this.ctx.fill();
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = '#D97706';
        this.ctx.stroke();

        // Inner star or dot
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size / 4, 0, Math.PI * 2);
        this.ctx.fillStyle = '#FDE68A';
        this.ctx.fill();
        this.ctx.restore();

        if (p.life >= p.maxLife || (p.life > p.homingStart && Math.hypot(p.targetX - p.x, p.targetY - p.y) < 15)) {
          this.particles.splice(i, 1);
        }
      } else if (p.type === 'spark') {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        this.ctx.save();
        this.ctx.globalAlpha = Math.max(0, p.alpha);
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = p.color;
        this.ctx.fill();
        this.ctx.restore();

        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
        }
      }
    }

    if (this.particles.length > 0) {
      this.animationFrame = requestAnimationFrame(() => this.animate());
    } else {
      this.animationFrame = null;
    }
  }
}

window.particleEngine = new ParticleEngine();
