import Image from "next/image";

export default function Flow() {
  return (
    <section id="flow" className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-14">
          <p
            className="text-sm tracking-widest mb-3"
            style={{ color: "var(--color-primary)", fontFamily: "sans-serif" }}
          >
            シンプルな4ステップで完了
          </p>
          <div className="w-12 h-px mx-auto mb-4" style={{ backgroundColor: "var(--color-primary)" }} />
          <h2 className="text-2xl md:text-3xl font-bold">買取の流れ</h2>
        </div>

        {/* ステップ画像 */}
        <div className="flex flex-col gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="w-full">
              <Image
                src={`/images/flow${n}.png`}
                alt={`ステップ${n}`}
                width={1240}
                height={228}
                className="w-full h-auto rounded-xl shadow-sm"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
