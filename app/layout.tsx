import type { Metadata } from "next";
import "./globals.css";
import MobileSidebarWrapper from "./components/MobileSidebarWrapper";
import Noise from "./components/Noise";
import { Geist, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const code = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-code" });

export const metadata: Metadata = {
  title: "Ru-Yun Luo — Portfolio｜羅如妘作品集",
  description:
    "羅如妘，政治大學應用數學系、數位內容學位學程。作品涵蓋數學視覺化研究、AI 推廣計畫的品牌與海報設計、平面設計與 Unity 3D 遊戲開發。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-Hant"
      suppressHydrationWarning
      className={cn("dark h-full antialiased", "font-sans", geist.variable, code.variable)}
    >
      <head>
        {/* 在畫面出現前套用上次選的主題，避免閃一下 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light'){var d=document.documentElement;d.classList.remove('dark');d.classList.add('light')}}catch(e){}`,
          }}
        />
      </head>
      <body className="app-bg min-h-full">
        <Noise />
        <div className="relative z-10 w-screen h-screen overflow-y-auto flex flex-col sm:flex-row gap-4 p-4 sm:p-6">
          {/* 手機版用 contents 讓這層不產生方框，漢堡按鈕與抽屜（fixed）才不會被面板的 backdrop-filter 困住 */}
          <div className="panel panel-side max-sm:contents rounded-2xl min-w-[250px] w-full sm:w-[250px] h-auto justify-start items-center flex flex-col overflow-x-hidden">
            <MobileSidebarWrapper />
          </div>
          <div className="panel w-full h-full flex sm:flex-1 min-w-[250px] rounded-2xl overflow-hidden relative">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
