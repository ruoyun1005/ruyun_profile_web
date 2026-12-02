"use client";

import { useEffect, useRef } from "react";
import { Climate_Crisis, JetBrains_Mono } from "next/font/google";

const display = Climate_Crisis({ subsets: ["latin"] });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: "700" });

type Node = {
  hx: number; hy: number; // 靜止位置
  x: number; y: number;
  vx: number; vy: number;
  c: string; e: number;   // 顯示字元、目前最大應變
  gx?: number; gy?: number; // 被抓住時相對游標的位移
};

const CHARS = "{}<>/;:=+*01#";
const K = 0.12;      // 彈簧係數
const ANCHOR = 0.018; // 回到原位的力
const DAMP = 0.86;   // 阻尼

/**
 * 首頁主視覺：質點－彈簧網格（soft body）
 * 「PORTFOLIO」被取樣成格點，相鄰格點以彈簧相連；游標會推開它，按住可以拖曳拉扯。
 */
export default function SoftBodyHero() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 顏色跟著主題（深色／淺色）變
    let accent = "#4B62B9", ink = "#f2f2f0";
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--ac").trim() || accent;
      ink = cs.getPropertyValue("--ink").trim() || ink;
    };
    readColors();
    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, step = 10;
    let nodes: Node[] = [];
    let links: [number, number, number][] = [];
    let grab: number[] = [];
    let mx = -1e4, my = -1e4, pmx = 0, pmy = 0, down = false;
    let raf = 0, buildTimer = 0;

    const build = () => {
      const r = wrap.getBoundingClientRect();
      W = Math.round(r.width);
      H = Math.round(r.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      step = W < 600 ? 7 : W < 1100 ? 10 : 12;

      // 把文字畫到隱藏畫布，再取樣成格點
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const g = off.getContext("2d");
      if (!g) return;
      const fam = display.style.fontFamily;
      g.fillStyle = "#fff";
      g.textAlign = "left";
      g.textBaseline = "alphabetic";
      // 版面：兩行右對齊、加大字距（PORT 比 FOLIO 短，所以自然往右縮）
      const TRACK = 0.16; // 字距，單位 em
      g.font = `400 100px ${fam}`;
      const em: Record<string, number> = {};
      for (const ch of "PORTFOLI") em[ch] = g.measureText(ch).width / 100;
      const lineW = (t: string) =>
        [...t].reduce((w, ch) => w + em[ch], 0) + TRACK * (t.length - 1);
      const m = g.measureText("PORTFOLIO");
      const asc = m.actualBoundingBoxAscent / 100;
      const cap = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 100;
      const gap = 0.32;
      const f = Math.min((W * 0.88) / lineW("FOLIO"), (H * 0.62) / (cap * 2 + gap));
      g.font = `400 ${f}px ${fam}`;
      const right = W * 0.94;
      const top = H * 0.52 - ((cap * 2 + gap) * f) / 2;
      const drawLine = (t: string, baseline: number) => {
        let x = right - lineW(t) * f;
        for (const ch of t) {
          g.fillText(ch, x, baseline);
          x += (em[ch] + TRACK) * f;
        }
      };
      drawLine("PORT", top + asc * f);
      drawLine("FOLIO", top + (asc + cap + gap) * f);

      const data = g.getImageData(0, 0, W, H).data;
      const index = new Map<string, number>();
      nodes = [];
      links = [];
      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (data[(y * W + x) * 4 + 3] > 90) {
            index.set(`${x},${y}`, nodes.length);
            nodes.push({
              hx: x, hy: y,
              x: reduce ? x : x + (Math.random() - 0.5) * step * 8,
              y: reduce ? y : y + (Math.random() - 0.5) * step * 8,
              vx: 0, vy: 0,
              c: CHARS[(Math.random() * CHARS.length) | 0], e: 0,
            });
          }
        }
      }
      for (const [key, i] of index) {
        const [x, y] = key.split(",").map(Number);
        for (const [dx, dy] of [[step, 0], [0, step], [step, step], [step, -step]]) {
          const j = index.get(`${x + dx},${y + dy}`);
          if (j !== undefined) links.push([i, j, Math.hypot(dx, dy)]);
        }
      }
    };

    const tick = () => {
      const R = Math.max(60, step * 9);
      for (const n of nodes) {
        n.e = 0;
        n.vx += (n.hx - n.x) * ANCHOR;
        n.vy += (n.hy - n.y) * ANCHOR;
      }
      for (const [i, j, rest] of links) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = ((d - rest) / d) * K * 0.5;
        a.vx += dx * f; a.vy += dy * f;
        b.vx -= dx * f; b.vy -= dy * f;
        const e = Math.abs(d - rest) / rest;
        if (e > a.e) a.e = e;
        if (e > b.e) b.e = e;
      }
      const clamp = (v: number) => Math.max(-24, Math.min(24, v));
      const pvx = clamp(mx - pmx), pvy = clamp(my - pmy);
      if (down) {
        for (const i of grab) {
          const n = nodes[i];
          n.vx += (mx + (n.gx ?? 0) - n.x) * 0.25;
          n.vy += (my + (n.gy ?? 0) - n.y) * 0.25;
        }
      } else {
        for (const n of nodes) {
          const dx = n.x - mx, dy = n.y - my;
          const d = Math.hypot(dx, dy);
          if (d < R) {
            const f = 1 - d / R;
            n.vx += (dx / (d || 1)) * f * 2.2 + pvx * f * 0.15;
            n.vy += (dy / (d || 1)) * f * 2.2 + pvy * f * 0.15;
          }
        }
      }
      for (const n of nodes) {
        n.vx *= DAMP; n.vy *= DAMP;
        n.x += n.vx; n.y += n.vy;
      }
      pmx = mx; pmy = my;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.font = `700 ${step * 1.3}px ${mono.style.fontFamily}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const n of nodes) {
        const t = Math.min(1, n.e * 4);
        ctx.globalAlpha = 0.82 + 0.18 * t;
        ctx.fillStyle = t > 0.3 ? accent : ink;
        ctx.fillText(n.c, n.x, n.y);
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!reduce) tick();
      draw();
      raf = requestAnimationFrame(loop);
    };

    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    const onMove = (e: PointerEvent) => pos(e);
    const onLeave = () => { if (!down) { mx = -1e4; my = -1e4; } };
    const onDown = (e: PointerEvent) => {
      pos(e);
      pmx = mx; pmy = my;
      const G = Math.max(40, step * 6);
      grab = [];
      nodes.forEach((n, i) => {
        const dx = n.x - mx, dy = n.y - my;
        if (dx * dx + dy * dy < G * G) { grab.push(i); n.gx = dx; n.gy = dy; }
      });
      down = grab.length > 0;
      if (down) wrap.setPointerCapture(e.pointerId);
    };
    const onUp = () => { down = false; grab = []; };

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    const ro = new ResizeObserver(() => {
      window.clearTimeout(buildTimer);
      buildTimer = window.setTimeout(build, 120);
    });

    let cancelled = false;
    Promise.all([
      document.fonts.load(`400 100px ${display.style.fontFamily}`),
      document.fonts.load(`700 12px ${mono.style.fontFamily}`),
    ])
      .catch(() => undefined)
      .then(() => {
        if (cancelled) return;
        build();
        ro.observe(wrap);
        loop();
      });

    return () => {
      cancelled = true;
      themeObserver.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(buildTimer);
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div className="relative h-full w-full select-none">
      <div ref={wrapRef} className="absolute inset-0 cursor-grab active:cursor-grabbing touch-pan-y" aria-hidden="true">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>

      <div
        className={`${display.className} pointer-events-none absolute inset-x-6 bottom-6 grid grid-cols-3 items-end text-[10px] tracking-[0.18em] text-[var(--ink)] sm:inset-x-8 sm:bottom-8 sm:text-[11px]`}
      >
        <span>MATH</span>
        <span className="text-center">DESIGN</span>
        <span className="text-right">PROGRAM</span>
      </div>
    </div>
  );
}
