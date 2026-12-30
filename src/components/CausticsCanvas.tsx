import { useEffect, useRef } from 'react';

interface CausticsCanvasProps {
  enabled: boolean;
  refractScale: number;
}

export function CausticsCanvas({ enabled, refractScale }: CausticsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const refractRef = useRef(refractScale);

  useEffect(() => {
    refractRef.current = refractScale;
  }, [refractScale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let lastDraw = 0;

    const resize = () => {
      // Soft half-res optical buffer cuts fill cost by ~80% and creates silkier fluid caustics
      const scale = 0.45;
      width = Math.max(320, Math.min(720, Math.floor(window.innerWidth * scale)));
      height = Math.max(200, Math.min(450, Math.floor(window.innerHeight * scale)));
      canvas.width = width;
      canvas.height = height;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    const motes = Array.from({ length: 18 }, (_, i) => ({
      xSeed: (i * 0.6180339) % 1,
      ySeed: ((i * 0.381966) + 0.17) % 1,
      speed: 0.4 + (i % 5) * 0.18,
      radius: 1.2 + (i % 3) * 0.9,
      hue: i % 3 === 0 ? '108, 232, 255' : i % 3 === 1 ? '167, 139, 250' : '255, 201, 139',
    }));

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00032;
      const energy = 1.05 + (refractRef.current / 45) * 0.45;

      // Deep void obsidian base gradient with richer atmospheric depth
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#020307');
      baseGrad.addColorStop(0.48, '#050915');
      baseGrad.addColorStop(1, '#080c19');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      if (!enabled) return;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Morphing luminous obsidian caustic pools
      const orbs = [
        {
          x: width * (0.2 + 0.16 * Math.sin(t * 1.05)),
          y: height * (0.22 + 0.13 * Math.cos(t * 0.82)),
          r: Math.max(width, height) * 0.52,
          inner: `rgba(108, 232, 255, ${(0.24 * energy).toFixed(3)})`,
          mid: `rgba(43, 98, 255, ${(0.095 * energy).toFixed(3)})`,
        },
        {
          x: width * (0.8 + 0.14 * Math.cos(t * 0.88)),
          y: height * (0.26 + 0.15 * Math.sin(t * 0.72)),
          r: Math.max(width, height) * 0.5,
          inner: `rgba(167, 139, 250, ${(0.22 * energy).toFixed(3)})`,
          mid: `rgba(74, 52, 168, ${(0.085 * energy).toFixed(3)})`,
        },
        {
          x: width * (0.52 + 0.18 * Math.sin(t * 0.62 + 1.8)),
          y: height * (0.78 + 0.12 * Math.cos(t * 0.74)),
          r: Math.max(width, height) * 0.48,
          inner: `rgba(218, 238, 255, ${(0.14 * energy).toFixed(3)})`,
          mid: `rgba(255, 201, 139, ${(0.068 * energy).toFixed(3)})`,
        },
        {
          x: width * (0.14 + 0.1 * Math.cos(t * 0.7)),
          y: height * (0.82 + 0.1 * Math.sin(t * 0.9)),
          r: Math.max(width, height) * 0.36,
          inner: `rgba(108, 232, 255, ${(0.13 * energy).toFixed(3)})`,
          mid: `rgba(167, 139, 250, ${(0.055 * energy).toFixed(3)})`,
        },
      ];

      for (const orb of orbs) {
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, orb.inner);
        g.addColorStop(0.42, orb.mid);
        g.addColorStop(1, 'rgba(2, 3, 7, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // 6 silk caustic light ribbons for dramatic crystal glass refraction
      const ribbonCount = 6;
      for (let i = 0; i < ribbonCount; i++) {
        const phase = t * (0.95 + i * 0.15) + i * 1.18;
        const yBase = height * (0.11 + i * 0.16);
        ctx.beginPath();
        ctx.moveTo(-20, yBase);

        const segments = 5;
        for (let s = 1; s <= segments; s++) {
          const sx = (width + 40) * (s / segments) - 20;
          const sy =
            yBase +
            Math.sin(phase + s * 0.95) * (26 + i * 4) +
            Math.cos(phase * 0.72 - s * 0.65) * 15;
          const cx = sx - (width / segments) * 0.5;
          const cy =
            yBase +
            Math.sin(phase + (s - 0.5) * 0.95) * (32 + i * 4);
          ctx.quadraticCurveTo(cx, cy, sx, sy);
        }

        const ribbonGrad = ctx.createLinearGradient(0, yBase - 34, width, yBase + 34);
        if (i % 3 === 0) {
          ribbonGrad.addColorStop(0, 'rgba(108, 232, 255, 0)');
          ribbonGrad.addColorStop(0.32, 'rgba(108, 232, 255, 0.34)');
          ribbonGrad.addColorStop(0.66, 'rgba(235, 248, 255, 0.24)');
          ribbonGrad.addColorStop(1, 'rgba(108, 232, 255, 0)');
        } else if (i % 3 === 1) {
          ribbonGrad.addColorStop(0, 'rgba(167, 139, 250, 0)');
          ribbonGrad.addColorStop(0.42, 'rgba(167, 139, 250, 0.28)');
          ribbonGrad.addColorStop(0.76, 'rgba(108, 232, 255, 0.22)');
          ribbonGrad.addColorStop(1, 'rgba(167, 139, 250, 0)');
        } else {
          ribbonGrad.addColorStop(0, 'rgba(255, 201, 139, 0)');
          ribbonGrad.addColorStop(0.48, 'rgba(255, 201, 139, 0.17)');
          ribbonGrad.addColorStop(0.8, 'rgba(220, 238, 255, 0.19)');
          ribbonGrad.addColorStop(1, 'rgba(255, 201, 139, 0)');
        }

        ctx.strokeStyle = ribbonGrad;
        ctx.lineWidth = 1.6 + (i % 2) * 1.1;
        ctx.stroke();
      }

      // Soft drifting optical bokeh motes
      for (const m of motes) {
        const mx = ((m.xSeed + Math.sin(t * m.speed + m.ySeed * 6) * 0.06 + 1) % 1) * width;
        const my = ((m.ySeed - t * 0.04 * m.speed + 10) % 1) * height;
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, m.radius * 4.5);
        glow.addColorStop(0, `rgba(${m.hue}, 0.55)`);
        glow.addColorStop(1, `rgba(${m.hue}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mx, my, m.radius * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    resize();
    drawFrame(1200);

    const handleResize = () => {
      resize();
      drawFrame(performance.now());
    };

    window.addEventListener('resize', handleResize);

    if (!reducedMotion && enabled) {
      const loop = (now: number) => {
        if (!document.hidden && now - lastDraw >= 64) {
          lastDraw = now;
          drawFrame(now);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        data-testid="caustics-canvas"
        className="h-full w-full block"
      />
      {/* Subtle architectural film grain */}
      <div
        className="absolute inset-0 opacity-[0.045] mix-blend-overlay"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.65) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />
      {/* Soft obsidian edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 25%, transparent 38%, rgba(3, 4, 7, 0.72) 100%)',
        }}
      />
    </div>
  );
}
