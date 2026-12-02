"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about", en: "ABOUT" },
  { href: "/math", en: "MATHEMATIC PROJECT" },
  { href: "/ai-outreach", en: "AI OUTREACH" },
  { href: "/graphic", en: "GRAPHIC DESIGN" },
  { href: "/web", en: "WEB DESIGN" },
  { href: "/game", en: "GAME DESIGN" },
];

export default function SideBar() {
  const pathname = usePathname();

  return (
    <nav className="w-full flex flex-col gap-3" aria-label="主要導覽">
      {links.map(({ href, en }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`group relative isolate flex h-[80px] w-full items-center justify-center overflow-hidden rounded-lg border px-4 text-center transition-all duration-300 hover:-translate-y-0.5 ${
              active
                ? "border-[var(--ac)] bg-[var(--ac)] text-white shadow-[0_0_22px_-4px_var(--ac)]"
                : "border-[var(--line)] bg-[var(--ac-fill)] text-[var(--body)] hover:border-[var(--ac)] hover:text-[var(--ink)]"
            }`}
          >
            {/* hover 時從左側滑入的藍色光帶 */}
            {!active && (
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-[var(--ac-fill-strong)] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
            )}

            <span className="font-en truncate text-[18px] font-bold leading-tight">{en}</span>
          </Link>
        );
      })}
    </nav>
  );
}
