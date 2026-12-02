"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BackHomeButton() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <Link
      href="/"
      className="group flex h-10 w-10 min-h-10 min-w-10 shrink-0 self-start items-center justify-center rounded-full border border-[var(--line)] bg-[var(--ac-fill)] transition-colors duration-300 hover:border-[var(--ac)] hover:bg-[var(--ac)]"
      aria-label="回到首頁"
    >
      <img src="/arrow-left-short.svg" alt="" className="opacity-70 dark:invert transition-all duration-200 group-hover:opacity-100 group-hover:invert" />
    </Link>
  );
}
