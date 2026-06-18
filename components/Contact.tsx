export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ backgroundColor: "var(--color-primary-dark)" }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center text-white">
        <p
          className="text-sm tracking-widest mb-3 opacity-80"
          style={{ fontFamily: "sans-serif" }}
        >
          経験豊富なスタッフが、あなたのお悩みに寄り添います
        </p>
        <h2 className="text-2xl md:text-3xl font-bold mb-12">
          まずはお気軽にご相談ください
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Web form */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
          >
            <div className="text-4xl mb-4">📝</div>
            <h3 className="font-bold text-lg mb-2">Webフォームから</h3>
            <p
              className="text-sm opacity-80 mb-6"
              style={{ fontFamily: "sans-serif" }}
            >
              翌営業日までにご連絡いたします
            </p>
            <a
              href="/satei"
              className="block py-3 px-6 rounded-lg font-bold text-sm transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "white",
                fontFamily: "sans-serif",
              }}
            >
              無料査定フォームへ
            </a>
          </div>

          {/* Phone */}
          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
          >
            <div className="text-4xl mb-4">📞</div>
            <h3 className="font-bold text-lg mb-2">お電話でのご相談</h3>
            <p
              className="text-sm opacity-80 mb-2"
              style={{ fontFamily: "sans-serif" }}
            >
              9:00 〜 18:00（土日祝も対応）
            </p>
            <p
              className="text-xs opacity-60 mb-4"
              style={{ fontFamily: "sans-serif" }}
            >
              通話料無料
            </p>
            <a
              href="tel:0120-123-456"
              className="block py-3 px-6 rounded-lg font-bold text-xl transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "white",
                color: "var(--color-primary-dark)",
                fontFamily: "sans-serif",
              }}
            >
              0120-123-456
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
