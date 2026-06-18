const reasons = [
  {
    num: "01",
    value: "0円",
    label: "仲介手数料",
    desc: "直接買取だから仲介手数料は一切かかりません。売却価格がそのまま手元に。",
  },
  {
    num: "02",
    value: "100%",
    label: "現状引き渡しOK",
    desc: "家具・家電・残置物はそのままでOK。片付けや処分の手間が省けます。",
  },
  {
    num: "03",
    value: "柔軟",
    label: "スケジュール対応",
    desc: "お客様のご都合に合わせて決済日を調整。急ぎでも、ゆっくりでも対応可能。",
  },
  {
    num: "04",
    value: "対応力",
    label: "複雑な不動産対応",
    desc: "共有持分・底地権・借地権など、難しい案件も売却まで最後までしっかり対応します。",
  },
];

export default function Reasons() {
  return (
    <section
      id="reasons"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--color-bg-light)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-14">
          <p
            className="text-sm tracking-widest mb-3"
            style={{ color: "var(--color-primary)", fontFamily: "sans-serif" }}
          >
            お客様に寄り添った、安心の買取サービス
          </p>
          <div className="w-12 h-px mx-auto mb-4" style={{ backgroundColor: "var(--color-primary)" }} />
          <h2 className="text-2xl md:text-3xl font-bold">
            選ばれる
            <span
              className="text-4xl md:text-5xl mx-2"
              style={{ color: "var(--color-accent)" }}
            >
              4
            </span>
            つの理由
          </h2>
        </div>

        {/* Reason cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div
              key={r.num}
              className="bg-white rounded-2xl p-8 text-center shadow-sm relative overflow-hidden"
            >
              <div
                className="absolute top-4 left-4 text-xs font-bold opacity-20 text-5xl leading-none"
                style={{ color: "var(--color-primary)", fontFamily: "sans-serif" }}
              >
                {r.num}
              </div>
              <div
                className="text-4xl font-bold mb-1 mt-4"
                style={{ color: "var(--color-accent)" }}
              >
                {r.value}
              </div>
              <div
                className="text-sm font-bold mb-4"
                style={{ color: "var(--color-primary-dark)" }}
              >
                {r.label}
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#666", fontFamily: "sans-serif" }}
              >
                {r.desc}
              </p>
              <div
                className="mt-4 text-xs font-bold"
                style={{ color: "var(--color-primary)", fontFamily: "sans-serif" }}
              >
                {r.num} point
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
