"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** 顯示 email，並提供一鍵複製（沒有設定郵件軟體的人也能用） */
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* 瀏覽器不允許時，使用者仍可手動選取文字 */
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="font-en break-all text-[clamp(20px,2.4vw,28px)] font-bold text-[var(--ink)] underline decoration-[var(--line)] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[var(--ac)]"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="font-zh inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--ac-fill)] px-4 text-[13px] text-[var(--body)] transition-all duration-200 hover:scale-105 hover:border-[var(--ac)]"
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied ? "已複製" : "複製"}
      </button>
    </div>
  );
}
