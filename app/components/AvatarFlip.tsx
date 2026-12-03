"use client";

import { useState } from "react";

/** 側欄頭像：點一下翻面，在插畫頭像與本人照片之間切換 */
export default function AvatarFlip() {
  const [flipped, setFlipped] = useState(false);

  const face =
    "absolute inset-0 overflow-hidden rounded-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label={flipped ? "切換成插畫頭像" : "切換成本人照片"}
      aria-pressed={flipped}
      className="group h-[100px] w-[100px] min-h-[100px] min-w-[100px] shrink-0 cursor-pointer rounded-full p-0 [perspective:600px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ac)]"
    >
      <span
        className={`relative block h-full w-full rounded-full outline-4 outline-[var(--ac)] transition-transform duration-700 ease-[cubic-bezier(.3,1.4,.5,1)] [transform-style:preserve-3d] group-hover:scale-95 ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <span className={face}>
          <img src="/media/avatar.png" alt="羅如妘的插畫頭像" width={100} height={100} className="block h-full w-full object-cover" />
        </span>
        <span className={`${face} [transform:rotateY(180deg)]`}>
          <img src="/media/avatar-photo-large.jpg" alt="羅如妘的照片" width={100} height={100} className="block h-full w-full object-cover" />
          {/* 跟插畫圖檔一樣的深色內框 */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_3px_#1c1c24]" />
        </span>
      </span>
    </button>
  );
}
