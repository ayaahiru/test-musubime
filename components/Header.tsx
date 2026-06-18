"use client";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold" style={{ color: "var(--color-primary-dark)" }}>
          結び目不動産
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm" style={{ fontFamily: "sans-serif" }}>
          <a href="#about" className="hover:opacity-70 transition-opacity">私たちの想い</a>
          <a href="#reasons" className="hover:opacity-70 transition-opacity">選ばれる理由</a>
          <a href="#flow" className="hover:opacity-70 transition-opacity">買取の流れ</a>
          <a href="#faq" className="hover:opacity-70 transition-opacity">よくある質問</a>
          <a
            href="#contact"
            className="px-5 py-2 rounded text-white text-sm font-medium transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--color-primary)", fontFamily: "sans-serif" }}
          >
            無料査定・ご相談
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          <div className="w-6 h-0.5 bg-gray-700 mb-1.5" />
          <div className="w-6 h-0.5 bg-gray-700 mb-1.5" />
          <div className="w-6 h-0.5 bg-gray-700" />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4 text-sm" style={{ fontFamily: "sans-serif" }}>
          <a href="#about" onClick={() => setMenuOpen(false)}>私たちの想い</a>
          <a href="#reasons" onClick={() => setMenuOpen(false)}>選ばれる理由</a>
          <a href="#flow" onClick={() => setMenuOpen(false)}>買取の流れ</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>よくある質問</a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="px-5 py-2 rounded text-white text-sm font-medium text-center"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            無料査定・ご相談
          </a>
        </div>
      )}
    </header>
  );
}
