"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type DesignCardProps = {
  title: string;
  kind?: string;
  images: string[];
};

export default function DesignCard({ title, kind, images }: DesignCardProps) {
  const [current, setCurrent] = useState(0);
  const many = images.length > 1;

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  return (
    <figure className="group m-0 flex w-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--ac-fill)] transition-colors duration-300 group-hover:border-[var(--ac)]">
        <img
          src={images[current]}
          alt={`${title}（${current + 1}/${images.length}）`}
          className="absolute inset-0 h-full w-full object-contain p-5"
        />
        {many && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="上一張"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)]/80 text-[var(--ink)] opacity-0 transition-all duration-300 hover:border-[var(--ac)] hover:bg-[var(--ac)] focus-visible:opacity-100 group-hover:opacity-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="下一張"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--panel)]/80 text-[var(--ink)] opacity-0 transition-all duration-300 hover:border-[var(--ac)] hover:bg-[var(--ac)] focus-visible:opacity-100 group-hover:opacity-100"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      <figcaption className="mt-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="font-zh text-[15px] font-bold text-[var(--ink)]">{title}</div>
          {kind && <div className="font-zh mt-0.5 text-[12px] text-[var(--mute)]">{kind}</div>}
        </div>
        {many && (
          <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label={`${title} 圖片`}>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={current === i}
                aria-label={`第 ${i + 1} 張`}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  current === i ? "w-5 bg-[var(--ac)]" : "w-1.5 bg-[var(--line)] hover:bg-[var(--mute)]"
                }`}
              />
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
