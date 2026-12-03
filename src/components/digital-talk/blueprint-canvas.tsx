"use client";
import { useEffect, useRef } from "react";

/**
 * Interactive architectural crosshair & crimson studio light-beam canvas
 * tailored to the /digital/lets-talk Website Studio aesthetic.
 */
export function BlueprintCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    const pointer = { x: 0.62, y: 0.34, tx: 0.62, ty: 0.34 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.065;
      pointer.y += (pointer.ty - pointer.y) * 0.065;

      ctx.clearRect(0, 0, width, height);

      const px = pointer.x * width;
      const py = pointer.y * height;

      // Primary signal-crimson studio spotlight
      const rMain = Math.max(width, height) * 0.56;
      const g1 = ctx.createRadialGradient(px, py, 0, px, py, rMain);
      g1.addColorStop(0, "rgba(232, 25, 25, 0.19)");
      g1.addColorStop(0.42, "rgba(255, 95, 72, 0.06)");
      g1.addColorStop(1, "rgba(11, 11, 11, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Secondary warm ivory rim glow
      const ox = width * (0.2 + Math.sin(time * 0.0003) * 0.06);
      const oy = height * (0.24 + Math.cos(time * 0.00025) * 0.06);
      const g2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(width, height) * 0.42);
      g2.addColorStop(0, "rgba(245, 241, 236, 0.065)");
      g2.addColorStop(1, "rgba(11, 11, 11, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Architectural precision crosshairs reactive to pointer proximity
      const step = 68;
      const radius = 260;
      ctx.lineWidth = 1;

      for (let gx = step * 0.5; gx < width; gx += step) {
        for (let gy = step * 0.5; gy < height; gy += step) {
          const dx = gx - px;
          const dy = gy - py;
          const dist = Math.hypot(dx, dy);
          const influence = dist < radius ? Math.pow(1 - dist / radius, 2) : 0;

          const shiftX = reduced || dist < 1 ? 0 : (dx / dist) * influence * 9;
          const shiftY = reduced || dist < 1 ? 0 : (dy / dist) * influence * 9;
          const x = gx + shiftX;
          const y = gy + shiftY;
          const arm = 3 + influence * 3.5;

          if (influence > 0.18) {
            ctx.strokeStyle = `rgba(232, 25, 25, ${(0.12 + influence * 0.52).toFixed(2)})`;
          } else {
            ctx.strokeStyle = "rgba(255, 255, 255, 0.075)";
          }

          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
        }
      }
    };

    const loop = (t: number) => {
      if (!visible || document.hidden) {
        raf = 0;
        return;
      }
      draw(t);
      if (!reduced) raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    resize();
    if (reduced) draw(0);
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

  return <canvas ref={canvasRef} className="dt-canvas" aria-hidden="true" />;
}
