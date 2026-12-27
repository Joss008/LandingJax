"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: number;
}

export default function ParticleMascot() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let isDisposed = false;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 105,
    };

    const img = new window.Image();
    img.src = "/logo-icon.png";

    const buildParticles = () => {
      if (!img.complete || img.naturalWidth === 0 || width === 0 || height === 0) {
        return;
      }

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const targetSize = Math.min(width, height) * 0.86;
      const drawW = Math.max(120, Math.floor(targetSize));
      const drawH = Math.max(120, Math.floor(targetSize));
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;

      offscreen.width = drawW;
      offscreen.height = drawH;
      offCtx.clearRect(0, 0, drawW, drawH);
      offCtx.drawImage(img, 0, 0, drawW, drawH);

      const imageData = offCtx.getImageData(0, 0, drawW, drawH).data;
      const gap = width < 420 ? 4 : 3;
      const nextParticles: Particle[] = [];

      for (let py = 0; py < drawH; py += gap) {
        for (let px = 0; px < drawW; px += gap) {
          const idx = (py * drawW + px) * 4;
          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];
          const a = imageData[idx + 3];

          const lum = (r + g + b) / 3;
          if (a < 45 || lum < 45) continue;

          const originX = offsetX + px;
          const originY = offsetY + py;

          // Initial swirl scatter so the mascot reforms smoothly on mount
          const angle = Math.atan2(py - drawH / 2, px - drawW / 2) + 1.4;
          const scatter = prefersReducedMotion ? 0 : 70 + ((px * 13 + py * 7) % 140);

          const alpha = Math.min(1, (a / 255) * (lum > 180 ? 1 : 0.92));
          // Subtle pearl-champagne/lilac reflection so chrome particles harmonize with Obsidian + Dark Plum + Champagne Gold
          const tintR = Math.min(255, Math.round(r * (lum > 225 ? 1.0 : 0.95) + (lum > 225 ? 4 : 0)));
          const tintG = Math.round(g * (lum > 225 ? 0.98 : 0.91));
          const tintB = Math.min(255, Math.round(b * (lum > 225 ? 0.93 : 1.02) + (lum > 225 ? 0 : 5)));

          nextParticles.push({
            x: originX + Math.cos(angle) * scatter,
            y: originY + Math.sin(angle) * scatter,
            originX,
            originY,
            vx: 0,
            vy: 0,
            size: lum > 220 ? 2.0 : 1.55,
            color: `rgba(${tintR}, ${tintG}, ${tintB}, ${alpha.toFixed(2)})`,
            phase: (px + py) * 0.03,
          });
        }
      }

      particles = nextParticles;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    img.onload = () => {
      if (!isDisposed) resize();
    };

    resize();
    window.addEventListener("resize", resize);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onClick = () => {
      if (prefersReducedMotion) return;
      // Burst swirl on click, then reform
      const cx = width / 2;
      const cy = height / 2;
      for (const p of particles) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const angle = Math.atan2(dy, dx) + 1.1;
        const impulse = 8 + (p.phase % 7);
        p.vx += Math.cos(angle) * impulse;
        p.vy += Math.sin(angle) * impulse;
      }
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 0.03;

      for (const p of particles) {
        if (!prefersReducedMotion) {
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const maxR = pointer.radius;

            if (distSq < maxR * maxR && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (maxR - dist) / maxR;
              const angle = Math.atan2(dy, dx);
              // Swirl tangential + outward push
              const swirlAngle = angle + 1.15;
              p.vx += Math.cos(swirlAngle) * force * 4.2;
              p.vy += Math.sin(swirlAngle) * force * 4.2;
            }
          }

          // Gentle spring back to origin to reform the mascot
          const homeDx = p.originX - p.x;
          const homeDy = p.originY - p.y;
          p.vx += homeDx * 0.075;
          p.vy += homeDy * 0.075;

          // Damping
          p.vx *= 0.82;
          p.vy *= 0.82;

          p.x += p.vx;
          p.y += p.vy;
        }

        const driftX = prefersReducedMotion ? 0 : Math.sin(tick + p.phase) * 0.35;
        const driftY = prefersReducedMotion ? 0 : Math.cos(tick + p.phase) * 0.35;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x + driftX, p.y + driftY, p.size, p.size);
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      isDisposed = true;
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] flex items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,184,105,0.09)_0%,rgba(49,32,84,0.34)_38%,transparent_66%)]"
      />
      <canvas
        ref={canvasRef}
        aria-label="Mascota JAX interactiva formada por partículas"
        className="w-full h-full block cursor-crosshair touch-none"
      />
    </div>
  );
}
