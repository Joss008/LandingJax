"use client";

import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  size: number;
  bright: boolean;
}

export default function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // Generate Fibonacci sphere + inner core points for a crisp 3D metallic point-cloud
    const points: Point3D[] = [];
    const outerCount = 210;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < outerCount; i++) {
      const y = 1 - (i / (outerCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        size: i % 7 === 0 ? 2.2 : 1.35,
        bright: i % 5 === 0,
      });
    }

    // Inner orbital ring points
    const ringCount = 56;
    for (let i = 0; i < ringCount; i++) {
      const angle = (i / ringCount) * Math.PI * 2;
      points.push({
        x: Math.cos(angle) * 1.28,
        y: Math.sin(angle) * 0.28,
        z: Math.sin(angle) * 1.28,
        size: 1.5,
        bright: i % 4 === 0,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.6;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.6;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let angleY = 0.4;
    const angleX = 0.25;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        angleY += 0.0045;
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;
      }

      const rotY = angleY + mouseX;
      const rotX = angleX + mouseY;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const scale = Math.min(width, height) * 0.31;
      const cx = width / 2;
      const cy = height / 2;
      const fov = 3.2;

      const projected: { px: number; py: number; z: number; alpha: number; size: number; bright: boolean }[] = [];

      for (const p of points) {
        // Rotate Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        // Rotate X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const perspective = fov / (fov + z2);
        const px = cx + x1 * scale * perspective;
        const py = cy + y2 * scale * perspective;
        const depthAlpha = Math.max(0.12, Math.min(0.95, (1.4 - z2) * 0.48));

        projected.push({
          px,
          py,
          z: z2,
          alpha: depthAlpha,
          size: p.size * perspective,
          bright: p.bright,
        });
      }

      // Draw subtle wireframe connections between nearby front-facing bright points
      ctx.lineWidth = 0.65;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (!a.bright || a.z > 0.35) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (!b.bright || b.z > 0.35) continue;
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < 4200) {
            const lineAlpha = (1 - distSq / 4200) * 0.22;
            ctx.strokeStyle = `rgba(212, 212, 216, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Sort back-to-front and draw particles
      projected.sort((a, b) => b.z - a.z);
      for (const pt of projected) {
        ctx.fillStyle = pt.bright
          ? `rgba(255, 255, 255, ${pt.alpha.toFixed(3)})`
          : `rgba(161, 161, 170, ${(pt.alpha * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, Math.max(0.8, pt.size), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Modelo 3D interactivo de red neuronal y arquitectura de puntos"
      className="w-full h-full block"
    />
  );
}
