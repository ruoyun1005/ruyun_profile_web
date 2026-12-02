import BackHomeButton from "../components/BackHomeButton";
import DesignCard from "../components/designCard";

const works = [
  {
    title: "應數系系服設計",
    kind: "服裝印刷・系所識別",
    images: ["/media/designcard1-1.svg", "/media/designcard1-2.svg", "/media/designcard1-3.svg"],
  },
  {
    title: "應數 × 資科之夜",
    kind: "活動主視覺",
    images: ["/media/designcard2.svg"],
  },
  {
    title: "應數系 55 週年紀念",
    kind: "紀念視覺",
    images: ["/media/designcard3-2.svg", "/media/designcard3-1.svg"],
  },
  {
    title: "系所宣傳與課程地圖",
    kind: "資訊設計・宣傳物",
    images: ["/media/designcard4-1.svg", "/media/designcard4-3.svg"],
  },
];

export default function Graphic() {
  return (
    <div className="flex w-full flex-col gap-6 overflow-y-auto p-6 sm:p-10">
      <BackHomeButton />

      <div className="flex w-full max-w-[1100px] flex-col gap-10 pb-10">
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
          <div>
            <div className="section-title">GRAPHIC DESIGN</div>
            <h1 className="font-zh text-[clamp(26px,3vw,36px)] font-bold leading-tight text-[var(--ink)]">
              應用數學系視覺設計
            </h1>
            <p className="text font-zh mt-5 max-w-[58ch]">
              2024–2025 年擔任應數系系學會美術宣傳，負責系服、大型活動主視覺、55 週年紀念與系所宣傳物，
              建立一套辨識度一致的系所視覺。
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)] text-center">
            {[
              ["角色", "美術宣傳"],
              ["期間", "2024–25"],
              ["作品", `${works.length + 1} 組`],
            ].map(([k, v]) => (
              <div key={k} className="bg-[color-mix(in_srgb,var(--ac)_9%,var(--panel))] px-5 py-3">
                <dt className="font-zh text-[11px] text-[var(--mute)]">{k}</dt>
                <dd className="font-zh m-0 mt-1 text-[14px] font-bold text-[var(--ink)]">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
          {works.map((w) => (
            <DesignCard key={w.title} title={w.title} kind={w.kind} images={w.images} />
          ))}
        </section>

        {/* 單獨展示：數學專業總整課程海報 */}
        <section>
          <div className="section-title">FEATURED POSTER</div>
          <figure className="group m-0 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--line)] bg-[var(--ac-fill)] p-4 sm:p-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
            <div className="overflow-hidden rounded-xl">
              <img
                src="/media/designcard4-2.svg"
                alt="114-1 數學專業總整課程海報"
                className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <figcaption className="flex flex-col gap-4 lg:pr-4">
              <div>
                <div className="font-zh text-[12px] text-[var(--mute)]">課程活動海報</div>
                <h2 className="font-zh mt-1 text-[22px] font-bold leading-snug text-[var(--ink)]">114-1 數學專業總整課程</h2>
              </div>
              <p className="text font-zh m-0">
                為應數系 114-1 學期「數學專業總整」課程活動設計的主視覺海報。
              </p>
              <dl className="m-0 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 border-t border-[var(--line)] pt-4 text-[13px]">
                <dt className="font-zh text-[var(--mute)]">日期</dt>
                <dd className="font-zh m-0 text-[var(--ink)]">12.15　12:00–14:00</dd>
                <dt className="font-zh text-[var(--mute)]">地點</dt>
                <dd className="font-zh m-0 text-[var(--ink)]">志希樓 E 化教室</dd>
              </dl>
            </figcaption>
          </figure>
        </section>
      </div>
    </div>
  );
}
