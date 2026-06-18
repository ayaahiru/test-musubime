import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-16 overflow-hidden bg-[#f5f0e8]">
      {/* 背景画像（右側） */}
      <div className="absolute inset-0">
        <Image
          src="/images/fv.png"
          alt=""
          fill
          className="object-cover object-right"
          priority
        />
        {/* 左側グラデーションオーバーレイ */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f5f0e8] via-[#f5f0e8]/90 to-transparent" />
      </div>

      {/* コンテンツ */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 lg:px-20 min-h-screen flex items-center">
        <div className="max-w-xl pt-8 pb-20">
          {/* タイトル画像 */}
          <div className="mb-6">
            <Image
              src="/images/tagline.png"
              alt="ほどく不安、むすぶ安心。"
              width={441}
              height={37}
              className="w-full max-w-[441px]"
            />
          </div>

          {/* 区切り線 */}
          <div className="w-16 h-px mb-6" style={{ backgroundColor: "var(--color-primary)" }} />

          {/* サブコピー */}
          <p
            className="text-sm md:text-base leading-relaxed mb-8 text-gray-600"
            style={{ fontFamily: "sans-serif" }}
          >
            共有持分・底地権・借地権の「売れない不安」を、「売れる安心」へ。
            <br />
            あなたのペースで、次の一歩をお手伝いします。
          </p>

          {/* バッジ */}
          <div className="mb-5">
            <Image
              src="/images/phone-badge.png"
              alt="仲介手数料0円 契約不適合責任免除"
              width={390}
              height={78}
              className="w-full max-w-[390px]"
            />
          </div>

          {/* CTAボタン */}
          <div className="mb-5">
            <a href="#contact">
              <Image
                src="/images/cta-btn.png"
                alt="無料査定を申し込む"
                width={390}
                height={80}
                className="w-full max-w-[390px] hover:opacity-90 transition-opacity cursor-pointer"
              />
            </a>
          </div>

          {/* 電話番号 */}
          <div
            className="flex items-center gap-3"
            style={{ fontFamily: "sans-serif" }}
          >
            <span
              className="text-xs px-2 py-1 rounded"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "white",
              }}
            >
              通話料無料
            </span>
            <a
              href="tel:0120-123-456"
              className="flex items-center gap-2 text-xl font-bold hover:opacity-70 transition-opacity"
              style={{ color: "var(--color-primary-dark)" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
              </svg>
              0120-123-456
            </a>
          </div>
          <p className="text-xs text-gray-500 mt-1 ml-24" style={{ fontFamily: "sans-serif" }}>
            9:00 〜 18:00（土日祝も対応）
          </p>
        </div>
      </div>

      {/* ボトムウェーブ */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" className="w-full block">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
