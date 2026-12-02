import BackHomeButton from "../components/BackHomeButton";

type WebProject = {
  no: string;
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  image?: string; // 放在 public/media/ 底下的截圖
  site?: string;  // 網站連結
  repo?: string;  // GitHub 連結
};

// TODO: 阿姊人皮鼓的個人負責部分、戀愛魔鏡泡泡的連結與截圖待補
const projects: WebProject[] = [
  {
    no: "01",
    title: "小廢物研究室 Corner Lab",
    subtitle: "心理測驗 Web App｜個人作品",
    desc: "「在徹底爛掉之前，先來看看你是哪一種可愛小廢物。」回答 10 道題目後揭曉你的小廢物角色，並可下載專屬結果卡片分享到社群。",
    tags: ["Next.js", "Tailwind CSS", "HeroUI", "Zustand", "html-to-image"],
    image: "/media/cornerlab-og.png",
    site: "https://cornerlab.vercel.app/",
  },
  {
    no: "02",
    title: "阿姊人皮鼓",
    subtitle: "網頁密室逃脫遊戲｜團隊專案",
    desc: "「一個在阿茶村流傳已久的阿姊鼓傳統。」以民間傳說為題材的網頁密室逃脫遊戲：玩家在四個關卡中拖曳、翻轉場景裡的物件尋找線索並解開機關，搭配音效與配樂推進劇情。",
    tags: ["Next.js", "Tailwind CSS", "dnd-kit"],
    image: "/media/sister-drum-cover.jpg",
    site: "https://sister-drum-game.vercel.app/",
  },
  {
    no: "03",
    title: "戀愛魔鏡泡泡",
    subtitle: "心理測驗配對交友網站｜團隊專案・開發中",
    desc: "用心理測驗產生的客觀特質標籤來配對，而不是以外貌為主。使用者可以依標籤與價值觀瀏覽其他人、查看彼此的契合度；破冰邀請須經對方同意，才會解鎖兩人的私密聊天室。",
    tags: ["React", "Vite", "TypeScript", "Supabase"],
  },
];

export default function WebDesign() {
  return (
    <div className="flex w-full flex-col gap-6 overflow-y-auto p-6 sm:p-10">
      <BackHomeButton />

      <div className="flex w-full max-w-[1100px] flex-col gap-10 pb-10">
        <section>
          <div className="section-title">WEB DESIGN</div>
          <h1 className="font-zh text-[clamp(26px,3vw,36px)] font-bold leading-tight text-[var(--ink)]">網頁設計與開發</h1>
          <p className="text font-zh mt-5 max-w-[58ch]">
            個人與團隊合作的網站專案，涵蓋介面設計與前後端實作。
          </p>
        </section>

        {projects.map((p) => (
          <article
            key={p.no}
            className={`group grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--line)] bg-[var(--ac-fill)] p-4 sm:p-6 ${p.image ? "lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-10" : ""}`}
          >
            {p.image && (
              <div className="relative aspect-[1200/630] overflow-hidden rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_70%,transparent)] transition-colors duration-300 group-hover:border-[var(--ac)]">
                <img
                  src={p.image}
                  alt={`${p.title} 網站畫面`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            )}

            <div className={`flex flex-col gap-4 ${p.image ? "lg:pr-4" : "max-w-[70ch] p-2"}`}>
              <div>
                <h2 className="font-zh mt-1 text-[24px] font-bold leading-snug text-[var(--ink)]">{p.title}</h2>
                <div className="font-zh text-[13px] text-[var(--mute)]">{p.subtitle}</div>
              </div>
              <p className="text font-zh m-0">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="font-en rounded-full border border-[var(--line)] bg-[var(--ac-fill)] px-3 py-1 text-[12px] text-[var(--body)]">
                    {t}
                  </span>
                ))}
              </div>
              {(p.site || p.repo) && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {p.site && (
                    <a
                      href={p.site}
                      className="font-en inline-flex min-h-11 items-center rounded-full bg-[var(--ac)] px-5 text-[15px] font-medium text-white transition-all duration-200 hover:scale-105 hover:brightness-110"
                    >
                      Visit Website ↗
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      className="font-en inline-flex min-h-11 items-center rounded-full border border-[var(--line)] bg-[var(--ac-fill)] px-5 text-[15px] font-medium text-[var(--ink)] transition-all duration-200 hover:scale-105 hover:border-[var(--ac)]"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
