"use client";

import { useState } from "react";

/** 側欄頭像：點一下翻面，在插畫頭像與本人照片之間切換 */
export default function AvatarFlip() {
  const [flipped, setFlipped] = useState(false);

  const faceBase =
    "absolute overflow-hidden rounded-full [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
  // 插畫面：100px，外框 4px → 外徑 108px
  const front = `${faceBase} inset-0`;
  // 照片面縮 5px（90px），內圈 2px＋間隙＋外圈 4px → 外徑同樣 108px，兩面大小一致
  const back = `${faceBase} inset-[5px]`;

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label={flipped ? "切換成插畫頭像" : "切換成本人照片"}
      aria-pressed={flipped}
      className="group h-[100px] w-[100px] min-h-[100px] min-w-[100px] shrink-0 cursor-pointer rounded-full p-0 [perspective:600px] focus-visible:outline-2 focus-visible:outline-offset-[12px] focus-visible:outline-[var(--ac)]"
    >
      <span
        className={`relative block h-full w-full rounded-full transition-transform duration-700 ease-[cubic-bezier(.3,1.4,.5,1)] [transform-style:preserve-3d] group-hover:scale-95 ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* 插畫面：維持原本單層外框 */}
        <span className={`${front} outline-4 outline-[var(--ac)]`}>
          <img src="/media/avatar.png" alt="羅如妘的插畫頭像" width={100} height={100} className="block h-full w-full object-cover" />
        </span>
        {/* 照片面：裡面細、外面粗的雙圈 */}
        <span className={`${back} [transform:rotateY(180deg)] shadow-[0_0_0_2px_var(--ac)] outline-4 outline-offset-[5px] outline-[var(--ac)]`}>
          <img src="/media/avatar-photo-large.jpg" alt="羅如妘的照片" width={100} height={100} className="block h-full w-full object-cover" />
        </span>
      </span>
    </button>
  );
}
