'use client';
import { useState } from 'react';
import SideBar from './SideBar';
import ThemeToggle from './ThemeToggle';
import { Mail } from 'lucide-react';
import { EMAIL, LINKEDIN } from './contact';

export default function MobileSidebarWrapper() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 手機版頂部 bar */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-14 right-10 z-30 sm:hidden
          w-11 h-11 rounded-full bg-[var(--panel-2)] border border-[var(--line)]
          flex flex-col gap-[5px] items-center justify-center
          transition-all duration-300 hover:scale-105"
        aria-label="開關選單"
      >
        <span className={`block w-4 h-[1.5px] bg-[var(--ink)] rounded transition-all duration-300 ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
        <span className={`block w-4 h-[1.5px] bg-[var(--ink)] rounded transition-all duration-300 ${open ? 'opacity-0 scale-x-0' : ''}`} />
        <span className={`block w-4 h-[1.5px] bg-[var(--ink)] rounded transition-all duration-300 ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
      </button>

      {/* 手機版遮罩 */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-10 sm:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar：手機版 drawer，桌機版正常 */}
      <div className={`
        fixed top-0 left-0 h-full z-20 transition-transform duration-300
        sm:static sm:translate-x-0 sm:z-auto sm:h-auto sm:flex-1 sm:flex
        bg-[color-mix(in_srgb,var(--ac)_6%,var(--panel))] border-r border-[var(--line)] rounded-r-2xl
        sm:bg-transparent sm:border-0 sm:rounded-2xl min-w-[250px] w-[250px]
        justify-start items-center flex flex-col p-[24px] pt-[24px]
        overflow-x-hidden overflow-y-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-[100px] w-[100px] min-h-[100px] min-w-[100px] shrink-0 rounded-full overflow-hidden outline-4 outline-[var(--ac)] duration-300 hover:scale-95">
          <img src="/media/avatar.png" alt="羅如妘的頭像" width={100} height={100} className="block h-full w-full object-cover" />
        </div>
        <div className="font-zh font-bold text-base mt-4 text-[var(--ink)]">羅如妘</div>
        <div className="font-en text-sm tracking-wider text-[var(--mute)]">Ru yun, Luo</div>
        <div className="flex gap-2 my-4 items-center">
          <a href="https://www.instagram.com/ruoyun1005/" aria-label="Instagram" className="bg-[var(--ac-fill)] border border-[var(--line)] text-[var(--body)] hover:bg-[var(--ac)] hover:border-[var(--ac)] hover:text-white w-[36px] h-[36px] rounded-full flex justify-center items-center transition-all duration-300 hover:scale-110">
            <span aria-hidden="true" className="block w-[17px] h-[17px] bg-current [mask:url(/Instagram.svg)_center/contain_no-repeat] [-webkit-mask:url(/Instagram.svg)_center/contain_no-repeat]" />
          </a>
          <a href="https://github.com/ruoyun1005" aria-label="GitHub" className="bg-[var(--ac-fill)] border border-[var(--line)] text-[var(--body)] hover:bg-[var(--ac)] hover:border-[var(--ac)] hover:text-white w-[36px] h-[36px] rounded-full flex justify-center items-center transition-all duration-300 hover:scale-110">
            <span aria-hidden="true" className="block w-[17px] h-[17px] bg-current [mask:url(/Github.svg)_center/contain_no-repeat] [-webkit-mask:url(/Github.svg)_center/contain_no-repeat]" />
          </a>
          {LINKEDIN && (
            <a href={LINKEDIN} aria-label="LinkedIn" className="bg-[var(--ac-fill)] border border-[var(--line)] text-[var(--body)] hover:bg-[var(--ac)] hover:border-[var(--ac)] hover:text-white w-[36px] h-[36px] rounded-full flex justify-center items-center transition-all duration-300 hover:scale-110">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.6h-4v-4.97c0-1.18-.02-2.7-1.7-2.7-1.7 0-1.96 1.28-1.96 2.61v5.06h-4v-11Z"/></svg>
            </a>
          )}
          <a href={`mailto:${EMAIL}`} aria-label={`寄信給 ${EMAIL}`} className="bg-[var(--ac-fill)] border border-[var(--line)] text-[var(--body)] hover:bg-[var(--ac)] hover:border-[var(--ac)] hover:text-white w-[36px] h-[36px] rounded-full flex justify-center items-center transition-all duration-300 hover:scale-110">
            <Mail size={17} strokeWidth={1.75} />
          </a>
        </div>
        <SideBar />
        {/* 顏色模式切換固定在側欄左下角 */}
        <div className="mt-auto self-start pt-6">
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}