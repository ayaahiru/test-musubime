import Image from "next/image";

const problems = [
  {
    icon: "/images/icon1.png",
    title: "共有持分のトラブル",
    desc: "他の共有者と話がまとまらない、自由に売却できない方に。持分のみの売却や、トラブル回避のご提案が可能です。",
  },
  {
    icon: "/images/icon2.png",
    title: "底地権を手放したい",
    desc: "地代が低い・管理が手間など、活用に悩む底地をスムーズに売却。借地人との調整も含めて対応します。",
  },
  {
    icon: "/images/icon3.png",
    title: "借地権の整理・売却",
    desc: "地主との関係や更新・売却でお悩みの方に。複雑な権利関係も専門知識でサポートします。",
  },
  {
    icon: "/images/icon4.png",
    title: "他社で断られた",
    desc: "他社で断られこの先どうすればいいか分からない方に。共有持分・底地権・借地権など難しい不動産も対応可能です。",
  },
];

export default function Problems() {
  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* セクション背景 */}
      <div className="absolute inset-0 opacity-5">
        <Image src="/images/about-bg.png" alt="" fill className="object-cover" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* セクションヘッダー（緑の吹き出し背景） */}
        <div className="relative mb-14">
          <div className="flex justify-center">
            <div className="relative px-12 py-8 text-center">
              <Image
                src="/images/about-section-bg.png"
                alt=""
                fill
                className="object-fill"
              />
              <div className="relative z-10">
                <p
                  className="text-sm tracking-widest mb-2 text-white"
                  style={{ fontFamily: "sans-serif" }}
                >
                  こんなお悩みありませんか？
                </p>
                <div className="w-12 h-px mx-auto mb-3 bg-white/50" />
                <h2 className="text-xl md:text-2xl font-bold text-white leading-snug">
                  複雑に絡み合った不動産の問題を、
                  <br className="hidden md:block" />
                  結び目買取が解きほぐします
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* 問題カード */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl p-8 text-center"
              style={{ backgroundColor: "var(--color-bg-light)" }}
            >
              <div className="flex justify-center mb-5">
                <Image
                  src={p.icon}
                  alt=""
                  width={60}
                  height={45}
                  className="object-contain"
                />
              </div>
              <h3
                className="text-base font-bold mb-3"
                style={{ color: "var(--color-primary-dark)" }}
              >
                {p.title}
              </h3>
              <p
                className="text-sm leading-relaxed text-gray-600"
                style={{ fontFamily: "sans-serif" }}
              >
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
