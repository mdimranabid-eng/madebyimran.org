"use client";
import { useEffect, useRef } from "react";

export type WorldTone = "neutral" | "film" | "web" | "mobile";

const PALETTES: Record<WorldTone, { r: number; g: number; b: number; r2: number; g2: number; b2: number }> = {
  neutral: { r: 124, g: 92, b: 255, r2: 201, g2: 173, b2: 134 },
  film: { r: 201, g: 173, b: 134, r2: 235, g2: 148, b2: 88 },
  web: { r: 245, g: 98, b: 82, r2: 245, g2: 241, b2: 236 },
  mobile: { r: 124, g: 92, b: 255, r2: 56, g2: 225, b2: 255 },
};

export function AmbientField({ tone }: { tone: WorldTone }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toneRef = useRef<WorldTone>(tone);

  useEffect(() => {
    toneRef.current = tone;
  }, [tone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;

    const pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };
    const color = { ...PALETTES.neutral };

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: (((i % 7) - 3) * 0.00018),
      vy: ((((i * 3) % 7) - 3) * 0.00018),
      size: 1 + (i % 3) * 0.65,
      alpha: 0.22 + (i % 5) * 0.1,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      const target = PALETTES[toneRef.current];
      const lerp = reduced ? 1 : 0.05;
      color.r += (target.r - color.r) * lerp;
      color.g += (target.g - color.g) * lerp;
      color.b += (target.b - color.b) * lerp;
      color.r2 += (target.r2 - color.r2) * lerp;
      color.g2 += (target.g2 - color.g2) * lerp;
      color.b2 += (target.b2 - color.b2) * lerp;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Primary interactive aurora spotlight
      const px = pointer.x * width;
      const py = pointer.y * height;
      const g1 = ctx.createRadialGradient(px, py, 0, px, py, Math.max(width, height) * 0.62);
      g1.addColorStop(0, `rgba(${color.r | 0}, ${color.g | 0}, ${color.b | 0}, 0.22)`);
      g1.addColorStop(0.5, `rgba(${color.r2 | 0}, ${color.g2 | 0}, ${color.b2 | 0}, 0.08)`);
      g1.addColorStop(1, "rgba(6, 6, 9, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Secondary counter-drifting light wash
      const ox = width * (0.78 + Math.sin(t * 0.00035) * 0.08);
      const oy = height * (0.28 + Math.cos(t * 0.00028) * 0.08);
      const g2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(width, height) * 0.45);
      g2.addColorStop(0, `rgba(${color.r2 | 0}, ${color.g2 | 0}, ${color.b2 | 0}, 0.16)`);
      g2.addColorStop(1, "rgba(6, 6, 9, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Kinetic particles + soft constellation links near pointer
      const linkDist = Math.min(width, 1200) * 0.14;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        const x = p.x * width;
        const y = p.y * height;
        const dx = x - px;
        const dy = y - py;
        const dist = Math.hypot(dx, dy);
        const boost = dist < linkDist * 1.5 ? 1 - dist / (linkDist * 1.5) : 0;

        ctx.beginPath();
        ctx.arc(x, y, p.size + boost * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color.r2 | 0}, ${color.g2 | 0}, ${color.b2 | 0}, ${(p.alpha + boost * 0.45).toFixed(2)})`;
        ctx.fill();

        if (boost > 0.1) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `rgba(${color.r | 0}, ${color.g | 0}, ${color.b | 0}, ${(boost * 0.16).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };

    const loop = (t: number) => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      drawFrame(t);
      if (!reduced) raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = e.clientY / Math.max(1, window.innerHeight);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    resize();
    if (reduced) drawFrame(0);
    else start();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", start);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={canvasRef} className="hx-canvas" aria-hidden="true" />;
}
