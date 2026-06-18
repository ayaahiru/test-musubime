import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AssessmentForm from "@/components/AssessmentForm";

export const metadata: Metadata = {
  title: "無料査定・ご相談 | 結び目不動産",
  description: "共有持分・底地権・借地権の無料査定はこちらから。お電話・Webフォームどちらでもお気軽にご相談ください。",
};

export default function SateiPage() {
  return (
    <>
      <Header />
      <main>
        {/* ページヘッダー */}
        <section
          className="pt-32 pb-16 text-center relative overflow-hidden"
          style={{ backgroundColor: "var(--color-bg-light)" }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236b7c5c' fill-opacity='0.5'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative max-w-2xl mx-auto px-6">
            <p
              className="text-sm tracking-widest mb-3"
              style={{ color: "var(--color-primary)", fontFamily: "sans-serif" }}
            >
              FREE ASSESSMENT
            </p>
            <div
              className="w-12 h-px mx-auto mb-5"
              style={{ backgroundColor: "var(--color-primary)" }}
            />
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              無料査定・ご相談
            </h1>
            <p
              className="text-sm leading-relaxed text-gray-600"
              style={{ fontFamily: "sans-serif" }}
            >
              フォームに必要事項をご入力の上、送信してください。
              <br />
              翌営業日までに担当者よりご連絡いたします。
            </p>
          </div>
        </section>

        {/* フォームセクション */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <AssessmentForm />
          </div>
        </section>

        {/* 電話相談バナー */}
        <section
          className="py-12"
          style={{ backgroundColor: "var(--color-bg-light)" }}
        >
          <div className="max-w-2xl mx-auto px-6 text-center">
            <p
              className="text-sm mb-4 text-gray-600"
              style={{ fontFamily: "sans-serif" }}
            >
              お急ぎの方はお電話でもご相談いただけます
            </p>
            <div
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full"
              style={{ backgroundColor: "var(--color-primary-dark)" }}
            >
              <span
                className="text-xs text-white/80 border border-white/40 rounded px-2 py-0.5"
                style={{ fontFamily: "sans-serif" }}
              >
                通話料無料
              </span>
              <a
                href="tel:0120-123-456"
                className="text-2xl font-bold text-white tracking-wider hover:opacity-80 transition-opacity"
                style={{ fontFamily: "sans-serif" }}
              >
                0120-123-456
              </a>
            </div>
            <p
              className="text-xs text-gray-500 mt-3"
              style={{ fontFamily: "sans-serif" }}
            >
              受付時間：9:00 〜 18:00（土日祝も対応）
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
