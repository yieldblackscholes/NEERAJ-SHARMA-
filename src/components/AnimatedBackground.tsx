import React, { useEffect, useRef } from 'react';

/**
 * AnimatedBackground (Full-Page Particle Network)
 * - Subtle green-tinted gradient background
 * - Particle network animation: ~150 particles
 * - Lines connecting particles within 250px
 * - World is 6x the viewport height
 * - Relative to scroll position
 */
export const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width: number;
    let height: number;
    let worldHeight: number;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      worldHeight = height * 6;
      canvas.width = width;
      canvas.height = height;
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * worldHeight;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 1.5 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > worldHeight) this.vy *= -1;
      }

      draw(viewOffset: number) {
        if (!ctx) return;
        const relativeY = this.y - viewOffset;
        
        // Only draw if visible in viewport
        if (relativeY >= -50 && relativeY <= height + 50) {
          ctx.beginPath();
          ctx.arc(this.x, relativeY, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(34, 197, 94, 0.4)';
          ctx.fill();
        }
      }
    }

    const init = () => {
      resize();
      particles = Array.from({ length: 150 }, () => new Particle());
    };

    const drawLines = (viewOffset: number) => {
      if (!ctx) return;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const relativeY1 = p1.y - viewOffset;
          const relativeY2 = p2.y - viewOffset;

          // Only calculate if at least one is somewhat visible
          if ((relativeY1 > -250 && relativeY1 < height + 250) || 
              (relativeY2 > -250 && relativeY2 < height + 250)) {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 250) {
              ctx.beginPath();
              ctx.moveTo(p1.x, relativeY1);
              ctx.lineTo(p2.x, relativeY2);
              const opacity = 1 - dist / 250;
              ctx.strokeStyle = `rgba(34, 197, 94, ${opacity * 0.2})`;
              ctx.stroke();
            }
          }
        }
      }
    };

    const animate = () => {
      if (!ctx) return;
      const scrollY = window.scrollY;
      ctx.clearRect(0, 0, width, height);

      particles.forEach(p => {
        p.update();
        p.draw(scrollY);
      });

      drawLines(scrollY);
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <div 
        className="absolute inset-0 bg-gradient-to-b from-[#ecfdf5] via-[#f0fdf4] to-[#dcfce7]" 
      />
      <canvas ref={canvasRef} className="block w-full h-full opacity-60" />
    </div>
  );
};
