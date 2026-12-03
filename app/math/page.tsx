'use client';
import { useState } from 'react';
import BackHomeButton from "../components/BackHomeButton";

export default function Math() {
  const [open, setOpen] = useState<number | null>(null);

  const projects = [
    {
      num: '1',
      title: 'Mathematical Structure and Geometric Foundations of Bézier Curves',
      desc: '從仿射幾何出發，系統性推導 de Casteljau 演算法與一般 Bézier 曲線公式，並分析凸包性、仿射不變性與細分等幾何性質；同時開發網頁互動工具，讓使用者拖曳控制點即時驗證這些性質。',
      tags: ['Curves', 'Geometry', 'Visualization'],
      demo: 'https://ruoyun1005.github.io/CAGD-Bezier-Curve-Visualization/',
      poster: '/media/math-poster.png',
      advisor: 'Prof. Pu-Zhao Kow',
    },
    {
      num: '2',
      title: 'Geometric Foundations of Freeform B-Spline Patches', 
      desc: '將 B-spline 曲線的理論延伸至三維，以張量積建構參數曲面，探討節點向量與局部控制性對曲面形狀的影響；並實作 3D 互動工具，即時呈現控制網格與曲面的對應關係。',
      tags: ['Surface', '3D', 'B-Spline'],
      demo: 'https://b-spline-patches.vercel.app/',
      poster: '/media/math-poster-2.png',
      advisor: 'Prof. Pu-Zhao Kow',
    },
    {
      num: '3',
      title: 'Soft Body Dynamics Simulation',
      desc: '以 C++ 與 OpenGL 實作的 3D 質點－彈簧軟體模擬器，參考 Desbrun、Schröder 與 Barr（1999）〈Interactive Animation of Structured Deformable Objects〉。將物體離散成質點與彈簧網格，計算彈簧回復力、重力與碰撞反彈，並以數值積分逐步推進物體的變形與運動。',
      tags: ['Mass-Spring', 'Numerical Integration', 'C++ / OpenGL'],
      advisor: 'Prof. Pu-Zhao Kow',
      repo: 'https://github.com/ruoyun1005/Soft-Body-Dynamics-Simulation',
      media: '/media/softbody-demo.gif',
    },
  ] as { num: string; title: string; desc: string; tags: string[]; demo?: string; poster?: string; repo?: string; media?: string; advisor?: string }[];

  return (
    <>

      {/* Lightbox */}
      {open !== null && projects[open].poster && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-6 cursor-zoom-out"
          onClick={() => setOpen(null)}
        >
          <img
            src={projects[open].poster!}
            alt="Research Poster"
            className="max-h-full max-w-full rounded-2xl object-contain"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}

      <div className="relative z-10 w-full overflow-y-auto p-6 sm:p-10">
        <div className="flex flex-col gap-6 w-full">
          <BackHomeButton />

          <div className="w-full flex flex-col gap-5 pb-6">

            {projects.map((p, i) => (
              <div key={i} className="shrink-0 rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-[var(--line)] bg-[var(--ac-fill)] transition-colors duration-300 hover:border-[#3a3a40]">
                {/* 背景大數字 */}
                <div className="absolute right-6 top-1/2 -translate-y-1/4 font-mono2 font-medium text-[120px] leading-none text-[var(--ink)] opacity-[0.06] select-none pointer-events-none">
                  {p.num}
                </div>

                <div className={`relative z-10 ${p.media ? "grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:gap-8" : "max-w-2xl"}`}>
                <div className="min-w-0">
                  <div className="section-title uppercase">Mathematical Project</div>
                  <h2 className="font-en font-bold text-[22px] text-[var(--ink)] leading-snug mt-2 mb-3">
                    {p.title}
                  </h2>
                  {p.advisor && (
                    <div className="font-mono2 -mt-1 mb-3 text-[11px] text-[var(--mute)]">Advisor — {p.advisor}・Dept. of Mathematical Sciences, NCCU</div>
                  )}
                  <p className="font-zh text-[15px] text-[var(--body)] leading-[1.9] mb-5">
                    {p.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map(t => (
                      <span key={t} className="font-mono2 text-[11px] border border-[var(--line)] rounded-full px-3 py-1 text-[var(--mute)] bg-[var(--ac-fill)]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 flex-wrap p-2">
                    {p.demo && (
                      <a
                        href={p.demo}
                        className="inline-flex min-h-11 items-center gap-2 font-en font-medium text-[15px] rounded-full px-5 bg-[var(--ac)] text-white hover:scale-105 hover:brightness-110 transition-all duration-200"
                      >
                        Open Interactive Demo ↗
                      </a>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        className="inline-flex min-h-11 items-center gap-2 font-en font-medium text-[15px] rounded-full px-5 bg-[var(--ac)] text-white hover:scale-105 hover:brightness-110 transition-all duration-200"
                      >
                        View on GitHub ↗
                      </a>
                    )}
                    {p.poster && (
                      <button
                        onClick={() => setOpen(i)}
                        className="inline-flex min-h-11 items-center gap-2 font-en font-medium text-[15px] rounded-full px-5 border border-[var(--line)] text-[var(--ink)] hover:scale-105 hover:border-[var(--ac)] transition-all duration-200 bg-[var(--ac-fill)]"
                      >
                        View Research Poster
                      </button>
                    )}
                  </div>
                </div>
                {p.media && (
                  <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-black/40">
                    <img src={p.media} alt={`${p.title} 模擬畫面`} className="block h-auto w-full" />
                  </div>
                )}
                </div>
              </div>
            ))}

            
          </div>
        </div>
      </div>
    
    </>
  );
}