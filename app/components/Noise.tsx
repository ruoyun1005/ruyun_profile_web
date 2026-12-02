"use client";

import { useEffect, useRef } from "react";

/** 背景的渲染雜訊：靜態灰階顆粒，放在面板後方，不影響內容閱讀 */
export default function Noise() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let img: ImageData;

    const resize = () => {
      const w = Math.min(720, window.innerWidth);
      canvas.width = w;
      canvas.height = Math.round((w * window.innerHeight) / window.innerWidth);
      img = ctx.createImageData(canvas.width, canvas.height);
      paint();
    };

    const paint = () => {
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() ** 2.6 * 255;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    };

    const loop = (t: number) => {
      if (t - last > 80) {
        last = t;
        paint();
      }
      raf = requestAnimationFrame(loop);
    };

    resize();
    void reduce;
    void loop;
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="noise-canvas pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
