import BackHomeButton from "../components/BackHomeButton";
import CopyEmail from "../components/CopyEmail";
import { EMAIL, LINKEDIN } from "../components/contact";

// 經歷依類型分組；同一職務有多個期間時列在 dates 裡
type Exp = { role: string; org: string; dates: string[] };
const experienceGroups: { title: string; items: Exp[] }[] = [
  {
    title: "工作",
    items: [
      { role: "兼任助理", org: "政大人工智慧跨域研究中心", dates: ["Sep 2026 – Dec 2026"] },
      { role: "軟體開發實習生", org: "鈊象電子", dates: ["Jul 2026 – Sep 2026"] },
    ],
  },
  {
    title: "研究",
    items: [
      { role: "研究獎助生", org: "AI 普羅米修斯計劃：形塑政大教育的未來構圖", dates: ["Mar 2025 – Jun 2026"] },
    ],
  },
  {
    title: "教學助理",
    items: [
      { role: "生成式 AI：文字與圖像生成的原理與實務", org: "課程教學助理", dates: ["Sep 2026 – Dec 2026", "Sep 2025 – Jan 2026"] },
      { role: "設計思考與人工智慧", org: "課程教學助理", dates: ["Mar 2026 – Jun 2026"] },
      { role: "生活中的未來語言：數學、Python 與 AI", org: "課程教學助理", dates: ["Mar 2026 – Jun 2026"] },
    ],
  },
  {
    title: "社群與設計",
    items: [
      { role: "美術宣傳", org: "政大應用數學系系學會", dates: ["Feb 2024 – Jan 2025"] },
      { role: "設計組組長", org: "SITCON 學生計算機年會", dates: ["Jan 2022 – Sep 2022"] },
    ],
  },
];

// 技能分類；icon 對應 public/ 底下已有的 svg
type Skill = { name: string; icon?: string };
const skillGroups: { en: string; zh: string; items: Skill[] }[] = [
  {
    en: "Design & Prototyping", zh: "設計與原型",
    items: [
      { name: "Figma", icon: "figma" }, { name: "Illustrator", icon: "illustrator" },
      { name: "Photoshop", icon: "photoshop" }, { name: "After Effects", icon: "aftereffect" },
      { name: "Affinity", icon: "affinity" }, { name: "Procreate", icon: "procreate" },
    ],
  },
  {
    en: "3D & Game", zh: "3D 與遊戲",
    items: [{ name: "Blender", icon: "blender" }, { name: "Unity", icon: "unity" }, { name: "Unreal Engine" }, { name: "Three.js" }],
  },
  {
    en: "Front-end", zh: "前端開發",
    items: [{ name: "Next.js" }, { name: "React" }, { name: "Tailwind CSS" }, { name: "TypeScript" }],
  },
  {
    en: "Back-end & Database", zh: "後端與資料庫",
    items: [{ name: "PostgreSQL" }, { name: "Supabase" }],
  },
  {
    en: "Programming Languages", zh: "程式語言",
    items: [{ name: "Python", icon: "python" }, { name: "C++", icon: "cplusplus" }, { name: "C#" }],
  },
  {
    en: "Math & Research", zh: "數學與研究工具",
    items: [{ name: "MATLAB" }, { name: "LaTeX" }, { name: "NumPy" }],
  },
];

export default function About() {
  return (
    <div className="flex flex-col gap-6 w-full overflow-y-auto p-6 sm:p-10">
      <BackHomeButton />

      <div className="w-full max-w-[1200px] grid grid-cols-1 gap-x-14 gap-y-14 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">

        {/* ABOUT ME */}
        <section className="xl:col-start-1 xl:row-start-1">
          <div className="section-title">ABOUT ME</div>
          <h1 className="font-zh text-[clamp(28px,3.4vw,40px)] font-bold leading-tight text-[var(--ink)]">
            以數學思考，用設計表達。
          </h1>
          <p className="font-zh mt-5 max-w-[60ch] text-[15px] leading-[1.9] text-[var(--body)]">
            我是羅如妘，錄取政治大學數位內容碩士學位學程（2027 入學），目前就讀政大應用數學系，並雙主修數位內容學位學程。我關注即時物理模擬與沉浸式互動體驗，希望結合數學建模與程式實作，打造能即時回應使用者、讓人身歷其境的互動作品。
            設計上，我也為 AI 推廣計畫建立品牌與活動視覺。
            目前在學校的 AI 中心負責講座與活動設計，並擔任生成式 AI 與設計思考相關課程的教學助理。
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Real-time Simulation", "Interactive Visualization", "Visual Design"].map((t) => (
              <span key={t} className="font-mono2 rounded-full border border-[var(--line)] px-3 py-1 text-[11px] text-[var(--mute)] bg-[var(--ac-fill)]">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="xl:col-start-2 xl:row-start-1 xl:pt-[26px]">
          <div className="section-title">EDUCATION</div>
          <div className="flex flex-col gap-5">
            {/* 碩士 */}
            <div>
              <div className="font-zh mb-2 text-[12px] font-bold text-[var(--mute)]">碩士</div>
              <div className="relative rounded-xl border border-[var(--ac)] bg-[var(--ac-fill-strong)] px-5 py-4">
                <span className="font-zh absolute right-4 top-4 rounded-full bg-[var(--ac)] px-2.5 py-0.5 text-[11px] font-bold text-white">
                  已錄取・2027 入學
                </span>
                <div className="font-zh pr-28 text-lg font-bold text-[var(--ink)]">數位內容碩士學位學程</div>
                <div className="font-zh mt-0.5 text-[13px] text-[var(--body)]">國立政治大學</div>
                <div className="font-en mt-1 text-[13px] text-[var(--mute)]">M.A. Digital Content and Technologies, NCCU</div>
              </div>
            </div>

            {/* 學士 */}
            <div>
              <div className="font-zh mb-2 text-[12px] font-bold text-[var(--mute)]">學士</div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--ac-fill)] px-5 py-1">
                {[
                  { k: "主修", name: "應用數學系", en: "B.S. Mathematical Sciences" },
                  { k: "雙主修", name: "數位內容學位學程", en: "Digital Content and Technologies" },
                ].map((e) => (
                  <div key={e.k} className="grid grid-cols-[52px_minmax(0,1fr)] items-baseline gap-3 border-t border-[var(--line)] py-3 first:border-t-0">
                    <span className="font-zh text-[12px] text-[var(--mute)]">{e.k}</span>
                    <div>
                      <div className="font-zh text-[16px] font-bold text-[var(--ink)]">{e.name}</div>
                      <div className="font-en text-[13px] text-[var(--mute)]">{e.en}</div>
                    </div>
                  </div>
                ))}
                <div className="font-zh border-t border-[var(--line)] py-2.5 text-[12px] text-[var(--mute)]">國立政治大學</div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="xl:col-span-2 xl:row-start-2">
          <div className="section-title">EXPERIENCE</div>
          <div className="grid grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-2">
            {experienceGroups.map((g) => (
              <div key={g.title}>
                <div className="font-zh mb-1 flex items-center gap-2 text-[13px] font-bold text-[var(--ink)]">
                  <span aria-hidden="true" className="h-3.5 w-1 rounded-full bg-[var(--ac)]" />
                  {g.title}
                </div>
                <ul className="m-0 list-none p-0">
                  {g.items.map((item) => (
                    <li
                      key={item.role + item.org}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-t border-[var(--line)] py-3.5 first:border-t-0"
                    >
                      <div className="min-w-0">
                        <div className="font-zh text-[15px] text-[var(--ink)]">{item.role}</div>
                        <div className="font-zh mt-0.5 text-[13px] text-[var(--mute)] group-hover:text-[var(--body)]">{item.org}</div>
                      </div>
                      <div className="flex flex-col items-end gap-0.5">
                        {item.dates.map((d) => (
                          <span key={d} className="font-mono2 whitespace-nowrap text-[11px] text-[var(--mute)]">{d}</span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS：橫跨兩欄的規格表 */}
        <section className="pb-8 xl:col-span-2 xl:row-start-3">
          <div className="mb-[10px] flex items-baseline justify-between gap-4">
            <div className="section-title mb-0">SKILLS</div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--ac-fill)]">
            {skillGroups.map((g) => (
              <div
                key={g.en}
                className="group grid grid-cols-1 gap-3 border-t border-[var(--line)] px-5 py-4 first:border-t-0 transition-colors duration-300 hover:bg-[var(--ac-fill)] md:grid-cols-[minmax(0,240px)_minmax(0,1fr)] md:items-center md:gap-6"
              >
                <div className="font-en text-[16px] font-bold text-[var(--ink)]">{g.en}</div>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {g.items.map((it) => (
                    <li
                      key={it.name}
                      className="flex h-9 items-center gap-2 rounded-lg border border-[var(--line)] bg-[color-mix(in_srgb,var(--panel)_70%,transparent)] px-3 text-[13px] text-[var(--body)] transition-colors duration-200 hover:border-[var(--ac)] hover:text-[var(--ink)]"
                    >
                      {it.icon ? (
                        <img src={`/${it.icon}.svg`} alt="" className="h-[18px] w-[18px]" />
                      ) : (
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--ac)]" />
                      )}
                      <span className="font-en">{it.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="pb-10 xl:col-span-2 xl:row-start-4">
          <div className="section-title">CONTACT</div>
          <div className="flex flex-col gap-5 rounded-2xl border border-[var(--line)] bg-[var(--ac-fill)] p-6 sm:p-8">
            <p className="font-zh m-0 text-[15px] text-[var(--body)]">合作、實習或任何想聊的事，歡迎來信。</p>
            <CopyEmail email={EMAIL} />
            {LINKEDIN && (
              <a
                href={LINKEDIN}
                className="font-en inline-flex w-fit min-h-10 items-center rounded-full border border-[var(--line)] px-4 text-[14px] text-[var(--ink)] transition-all duration-200 hover:scale-105 hover:border-[var(--ac)]"
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
