"use client";
import { useState } from "react";
import BackHomeButton from "../components/BackHomeButton";

function ProjectHead({ no, title, engine, subtitle }: { no: string; title: string; engine: string; subtitle: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--line)] pb-4">
      <div>
        <h2 className="font-en m-0 mt-1 text-[clamp(26px,3vw,36px)] font-bold leading-tight text-[var(--ink)]">{title}</h2>
        <div className="font-zh mt-1 text-[14px] text-[var(--mute)]">{subtitle}</div>
      </div>
      <span className="font-en rounded-full border border-[var(--line)] bg-[var(--ac-fill)] px-4 py-1.5 text-[13px] text-[var(--body)]">
        {engine}
      </span>
    </div>
  );
}

export default function Game() {
  const [openVideo, setOpenVideo] = useState(false);

  return (
    <>
      <div className="flex w-full flex-col gap-6 overflow-y-auto p-6 sm:p-10">
        <BackHomeButton />

        <div className="flex w-full max-w-[1100px] flex-col gap-16 pb-10">
          <section>
            <div className="section-title">GAME DESIGN</div>
            <h1 className="font-zh text-[clamp(26px,3vw,36px)] font-bold leading-tight text-[var(--ink)]">遊戲設計與開發</h1>
            <p className="text font-zh mt-5 max-w-[58ch]">
              以 Unity 與 Unreal Engine 開發的 3D 遊戲專案。
            </p>
          </section>

          {/* ---------- 01 Super Bob ---------- */}
          <article className="flex flex-col gap-6">
            <ProjectHead no="01" title="Super Bob" engine="Unity" subtitle="雙人本地合作 3D 闖關遊戲｜戰鬥關卡 × 益智關卡" />
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <button
                type="button"
                onClick={() => setOpenVideo(true)}
                className="group relative block cursor-pointer overflow-hidden rounded-2xl border border-[var(--line)] p-0 transition-colors duration-300 hover:border-[var(--ac)]"
                aria-label="播放 Super Bob 遊玩影片"
              >
                <img
                  src="/media/game-poster.png"
                  alt="Super Bob 遊戲畫面"
                  className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="font-en absolute bottom-4 left-4 rounded-full bg-[var(--ac)] px-4 py-2 text-[13px] font-bold text-white">
                  ▶ Play video
                </span>
              </button>
              <p className="text font-zh m-0">
                《Super Bob》是以 Unity 開發的雙人本地合作 3D 闖關遊戲，包含戰鬥與益智解謎兩類關卡。
                玩家需要分工合作、逐步升級角色技能來完成關卡目標；大廳、金幣、技能升級與星等評分系統串起完整的遊玩循環。
              </p>
            </div>
          </article>

          {/* ---------- 02 Brain Rot ---------- */}
          <article className="flex flex-col gap-6">
            <ProjectHead no="02" title="Brain Rot" engine="Unreal Engine" subtitle="病毒入侵人體大腦｜3D 動作遊戲" />
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
              <div className="group overflow-hidden rounded-2xl border border-[var(--line)] transition-colors duration-300 hover:border-[var(--ac)]">
                <img src="/media/brainrot-title.jpg" alt="Brain Rot 遊戲開始畫面" className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
              <p className="text font-zh m-0">
                《Brain Rot》是「進階遊戲引擎開發」課程的期末團隊專案（5 人、5 週），一款以「病毒入侵人體大腦」為主題的 3D 動作遊戲。
                玩家扮演病毒感染體，在場景中攻擊免疫細胞敵人。我負責敵人 AI、美術資源流程與玩家攻擊特效。
              </p>
            </div>
          </article>
        </div>
      </div>

      {openVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4"
          onClick={() => setOpenVideo(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenVideo(false)}
              className="absolute right-3 top-3 z-10 h-10 w-10 rounded-full bg-[var(--ac)] text-xl text-white"
              aria-label="關閉影片"
            >
              ×
            </button>
            <video src="/media/game-video.mp4" controls autoPlay className="block h-auto w-full" />
          </div>
        </div>
      )}
    </>
  );
}
