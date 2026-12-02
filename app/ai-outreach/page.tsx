import BackHomeButton from "../components/BackHomeButton";
import CountUp from "../components/CountUp";

const posters = [
  { src: "/media/poster-1.png", series: "焦點工作坊", title: "大一新起點" },
  { src: "/media/poster-2.png", series: "奇異點工作坊", title: "復盤寫作術 × AI" },
  { src: "/media/poster-4.png", series: "PyDay 2025", title: "Python 工作坊" },
  { src: "/media/poster-6.png", series: "奇異點工作坊", title: "負責任地使用生成式影像" },
  { src: "/media/poster-7.png", series: "奇異點工作坊", title: "國民 AI 女友" },
  { src: "/media/poster-5.png", series: "奇異點工作坊", title: "AI 智慧與 AR 眼鏡的未來" },
  { src: "/media/poster-11.png", series: "奇異點工作坊", title: "讓 Google 幫你上班：Apps Script 實戰" },
  { src: "/media/poster-.png", series: "奇異點工作坊", title: "Gemini Veo 3：全民導演不是夢" },
];

const identity = [
  { src: "/media/diveai-icon.svg", title: "呆一布呀 YouTube 頻道", kind: "頻道識別" },
  { src: "/media/shorts-icon.svg", title: "AI 知識快問快答", kind: "短影音企劃識別" },
];

const merch = [
  { src: "/media/coffee-bg.png", title: "聯名咖啡包", kind: "包裝設計" },
  { src: "/media/sticker-bg.png", title: "呆一布 LINE 貼圖", kind: "角色貼圖" },
];

const stats = [
  { icon: "/media/youtube-icon.svg", bg: "/media/youtube-bg.png", label: "呆一布呀 DIVEAI 頻道", metric: "訂閱人數", end: 1000, note: "已發布 16 部影片" },
  { icon: "/media/presentation-icon.svg", bg: "/media/presentation-bg.png", label: "奇異點工作坊 講座", metric: "參與人數", end: 1000, note: "已舉辦 10 場講座" },
];

function Caption({ title, kind }: { title: string; kind: string }) {
  return (
    <div className="mt-3 flex items-baseline justify-between gap-3">
      <span className="font-zh text-[14px] font-bold text-[var(--ink)]">{title}</span>
      <span className="font-zh shrink-0 text-[12px] text-[var(--mute)]">{kind}</span>
    </div>
  );
}

export default function AiOutreach() {
  return (
    <div className="flex w-full flex-col gap-6 overflow-y-auto p-6 sm:p-10">
      <BackHomeButton />

      <div className="flex w-full max-w-[1100px] flex-col gap-14 pb-10">
        {/* 標題與概述 */}
        <section className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:items-end">
          <div>
            <div className="section-title">AI OUTREACH CAMPAIGN</div>
            <h1 className="font-zh text-[clamp(26px,3vw,36px)] font-bold leading-tight text-[var(--ink)]">
              AI 推廣計畫｜品牌與活動視覺
            </h1>
            <p className="text font-zh mt-5 max-w-[58ch]">
              由政治大學蔡炎龍教授主持的校園 AI 推廣計畫，透過講座、工作坊與影音內容，降低大眾理解 AI 的門檻。
              我負責建立計畫的整體視覺：從 YouTube 頻道識別、系列工作坊海報，到聯名咖啡包與貼圖等周邊產品。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["品牌識別", "海報設計", "周邊產品"].map((r) => (
                <span key={r} className="font-zh rounded-full border border-[var(--line)] bg-[var(--ac-fill)] px-4 py-1.5 text-[13px] text-[var(--body)]">
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {stats.map((s) => (
              <div key={s.label} className="relative h-[170px] overflow-hidden rounded-2xl border border-[var(--line)]">
                <img src={s.bg} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[#0b1430]/85" />
                <div className="absolute inset-0 flex flex-col justify-between p-5">
                  <div className="flex items-center gap-2">
                    <img src={s.icon} alt="" className="h-5 w-5" />
                    <span className="font-zh text-[13px] font-bold text-[var(--body)]">{s.label}</span>
                  </div>
                  <div>
                    <div className="font-en text-[56px] font-bold leading-none text-white">
                      <CountUp end={s.end} />+
                    </div>
                    <div className="font-zh mt-2 flex justify-between text-[12px] text-[var(--mute)]">
                      <span>{s.metric}</span>
                      <span>{s.note}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 視覺識別 */}
        <section>
          <div className="section-title">VISUAL IDENTITY</div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {identity.map((it) => (
              <figure key={it.title} className="m-0">
                <div className="group flex aspect-[16/10] items-center justify-center rounded-2xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--ac)_18%,#161a26)] transition-colors duration-300 hover:border-[var(--ac)]">
                  <img src={it.src} alt={it.title} className="max-h-[55%] max-w-[60%] transition-transform duration-500 group-hover:scale-105" />
                </div>
                <Caption title={it.title} kind={it.kind} />
              </figure>
            ))}
          </div>
        </section>

        {/* 周邊產品 */}
        <section>
          <div className="section-title">PRODUCT DESIGN</div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {merch.map((it) => (
              <figure key={it.title} className="m-0">
                <div className="group aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--ac-fill)]">
                  <img src={it.src} alt={it.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <Caption title={it.title} kind={it.kind} />
              </figure>
            ))}
          </div>
        </section>

        {/* 工作坊海報 */}
        <section>
          <div className="mb-[10px] flex items-baseline justify-between gap-4">
            <div className="section-title mb-0">POSTER DESIGN</div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {posters.map((p) => (
              <figure key={p.src} className="group m-0">
                <div className="aspect-[3/4] overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--ac-fill)]">
                  <img src={p.src} alt={`${p.series}｜${p.title}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <figcaption className="mt-2.5">
                  <div className="font-zh text-[11px] text-[var(--mute)]">{p.series}</div>
                  <div className="font-zh mt-0.5 text-[13px] font-bold leading-snug text-[var(--ink)]">{p.title}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
