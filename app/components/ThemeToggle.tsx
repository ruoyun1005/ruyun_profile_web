"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

/** 深色／淺色切換：改 <html> 的 class，並記在 localStorage */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    // 依 <html> 目前的 class 同步按鈕狀態（class 由 layout 裡的開頁腳本先設好）
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* 無法儲存時仍可切換 */
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "切換成淺色" : "切換成深色"}
      title={theme === "dark" ? "淺色" : "深色"}
      className="group w-[36px] h-[36px] rounded-full flex justify-center items-center border border-[var(--line)] bg-[var(--ac-fill)] text-[var(--body)] transition-all duration-300 hover:scale-110 hover:bg-[var(--ac)] hover:border-[var(--ac)] hover:text-white"
    >
      {theme === "dark" ? <Sun size={17} strokeWidth={1.75} /> : <Moon size={17} strokeWidth={1.75} />}
    </button>
  );
}
