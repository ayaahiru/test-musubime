"use client";
import { useState } from "react";

const faqs = [
  {
    q: "古い物件でも買い取ってもらえますか？",
    a: "はい、築年数に関わらず買取可能です。築40年以上の物件も多数買取実績がございます。物件の状態を拝見した上で、適正な価格をご提示いたします。",
  },
  {
    q: "荷物はそのままでいいですか？",
    a: "はい、家具・家電・生活用品など、そのままの状態でお引渡しいただけます。残置物の処分費用はかかりません。",
  },
  {
    q: "住みながら売却できますか？",
    a: "もちろん可能です。お引渡し日はお客様のご都合に合わせて調整いたします。新居への引っ越しが完了してからでも大丈夫です。",
  },
  {
    q: "査定にはどのくらい時間がかかりますか？",
    a: "概算査定は当日〜翌日にはご回答可能です。現地確認後の正式査定も、通常1〜2日程度でご提示いたします。",
  },
  {
    q: "仲介で売るより安くなりませんか？",
    a: "直接買取のため仲介相場より価格は下がりますが、仲介手数料（売却価格の3%+6万円）が不要、売却後のトラブルリスクがない、確実に売れるという大きなメリットがあります。",
  },
];

function FaqItem({ faq }: { faq: (typeof faqs)[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b" style={{ borderColor: "#e5e0d8" }}>
      <button
        className="w-full flex items-start gap-4 py-6 text-left"
        onClick={() => setOpen(!open)}
      >
        <span
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ backgroundColor: "var(--color-accent)" }}
        >
          Q
        </span>
        <span className="flex-1 font-bold text-base" style={{ color: "#333" }}>
          {faq.q}
        </span>
        <span
          className="flex-shrink-0 text-xl transition-transform"
          style={{
            color: "var(--color-primary)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
          }}
        >
          +
        </span>
      </button>
      {open && (
        <div className="flex gap-4 pb-6">
          <span
            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            A
          </span>
          <p className="text-sm leading-relaxed" style={{ color: "#555", fontFamily: "sans-serif" }}>
            {faq.a}
          </p>
        </div>
      )}
    </div>
  );
}

export default function Faq() {
  return (
    <section
      id="faq"
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--color-bg-light)" }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="w-12 h-px mx-auto mb-4" style={{ backgroundColor: "var(--color-primary)" }} />
          <h2 className="text-2xl md:text-3xl font-bold">よくある質問</h2>
        </div>
        <div>
          {faqs.map((faq) => (
            <FaqItem key={faq.q} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
