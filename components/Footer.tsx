export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-10 justify-between mb-10">
          {/* Logo & address */}
          <div>
            <p className="text-xl font-bold mb-3">結び目不動産</p>
            <p
              className="text-sm text-gray-400 leading-relaxed"
              style={{ fontFamily: "sans-serif" }}
            >
              〒100-0001 東京都千代田区千代田1-1-1
              <br />
              結び目ビル5F
            </p>
          </div>

          {/* Nav */}
          <nav
            className="flex flex-col gap-3 text-sm text-gray-400"
            style={{ fontFamily: "sans-serif" }}
          >
            <a href="#about" className="hover:text-white transition-colors">私たちの想い</a>
            <a href="#reasons" className="hover:text-white transition-colors">結び目不動産が選ばれる理由</a>
            <a href="#flow" className="hover:text-white transition-colors">買取の流れ</a>
            <a href="#faq" className="hover:text-white transition-colors">よくある質問</a>
            <a href="#contact" className="hover:text-white transition-colors">無料査定・ご相談</a>
          </nav>
        </div>

        <div
          className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500"
          style={{ fontFamily: "sans-serif" }}
        >
          © 2026 結び目不動産 All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
