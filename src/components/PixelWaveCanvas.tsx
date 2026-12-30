"use client";

import { useEffect, useRef } from "react";

const PALETTE = [
  "#0a2fff",
  "#ff3b14",
  "#ffb703",
  "#ff9bea",
  "#00a6e8",
  "#f4f3ee",
];

/**
 * Interactive dark-band pixel-wave canvas inspired by kenyzachelin.com/en/about.
 * Defers animation post-mount and renders a static composed ribbon when
 * `prefers-reduced-motion: reduce` is active.
 */
export function PixelWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 220);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.0011;
      ctx.clearRect(0, 0, width, height);

      const cell = width < 640 ? 11 : 13;
      const gap = 2;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      for (let c = 0; c < cols; c++) {
        const x = c * cell;
        const normX = c / cols;
        const waveCenter =
          height * 0.52 +
          Math.sin(normX * Math.PI * 2.2 + t) * (height * 0.19) +
          Math.cos(normX * Math.PI * 4.1 - t * 0.7) * (height * 0.06);

        for (let r = 0; r < rows; r++) {
          const y = r * cell;
          const distFromWave = Math.abs(y - waveCenter);
          const bandWidth = height * 0.23;

          if (distFromWave > bandWidth * 1.35) continue;

          // Deterministic pseudo-random scatter at edges
          const hash = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
          const rand = hash - Math.floor(hash);

          const falloff = 1 - distFromWave / (bandWidth * 1.35);
          let probability = falloff * falloff * 1.15;

          if (pointerRef.current.active) {
            const dx = x - px;
            const dy = y - py;
            const pointerDist = Math.sqrt(dx * dx + dy * dy);
            if (pointerDist < 120) {
              probability += (1 - pointerDist / 120) * 0.45;
            }
          }

          if (rand > probability) continue;

          const colorIdx = Math.floor(
            ((c * 3 + r * 5 + Math.floor(t * 2.2)) % PALETTE.length +
              PALETTE.length) %
              PALETTE.length
          );

          const sizeFactor =
            distFromWave > bandWidth * 0.78 && rand > 0.45 ? 0.55 : 1;
          const drawSize = (cell - gap) * sizeFactor;
          const offset = (cell - gap - drawSize) * 0.5;

          ctx.fillStyle = PALETTE[colorIdx];
          ctx.fillRect(x + offset, y + offset, drawSize, drawSize);
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);

    if (reducedMotion) {
      drawFrame(1800);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const tick = (now: number) => {
      drawFrame(now);
      animId = window.requestAnimationFrame(tick);
    };
    animId = window.requestAnimationFrame(tick);

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: (event.clientX - rect.left) / Math.max(rect.width, 1),
        y: (event.clientY - rect.top) / Math.max(rect.height, 1),
        active: true,
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive colorful pixel wave mosaic"
      className="w-full h-[220px] sm:h-[290px] md:h-[340px] block"
    />
  );
}
