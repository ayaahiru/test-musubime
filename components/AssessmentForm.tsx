"use client";
import { useState } from "react";

type FormData = {
  propertyType: string;
  prefecture: string;
  city: string;
  address: string;
  size: string;
  name: string;
  furigana: string;
  phone: string;
  email: string;
  contactMethod: string;
  message: string;
  privacy: boolean;
};

const initialData: FormData = {
  propertyType: "",
  prefecture: "",
  city: "",
  address: "",
  size: "",
  name: "",
  furigana: "",
  phone: "",
  email: "",
  contactMethod: "",
  message: "",
  privacy: false,
};

const propertyTypes = [
  "共有持分",
  "底地権",
  "借地権",
  "区分マンション",
  "一戸建て",
  "土地",
  "その他",
];

const prefectures = [
  "北海道","青森県","岩手県","宮城県","秋田県","山形県","福島県",
  "茨城県","栃木県","群馬県","埼玉県","千葉県","東京都","神奈川県",
  "新潟県","富山県","石川県","福井県","山梨県","長野県","岐阜県",
  "静岡県","愛知県","三重県","滋賀県","京都府","大阪府","兵庫県",
  "奈良県","和歌山県","鳥取県","島根県","岡山県","広島県","山口県",
  "徳島県","香川県","愛媛県","高知県","福岡県","佐賀県","長崎県",
  "熊本県","大分県","宮崎県","鹿児島県","沖縄県",
];

function FieldLabel({ label, required }: { label: string; required?: boolean }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <span className="font-bold text-sm" style={{ color: "#333" }}>
        {label}
      </span>
      {required && (
        <span
          className="text-xs px-1.5 py-0.5 rounded text-white"
          style={{ backgroundColor: "var(--color-accent)", fontFamily: "sans-serif" }}
        >
          必須
        </span>
      )}
    </div>
  );
}

const inputClass =
  "w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 transition-all";
const inputStyle = {
  borderColor: "#ddd",
  fontFamily: "sans-serif",
} as React.CSSProperties;

export default function AssessmentForm() {
  const [form, setForm] = useState<FormData>(initialData);
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormData, v: string | boolean) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <div className="text-center py-20">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-4">送信が完了しました</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-8" style={{ fontFamily: "sans-serif" }}>
          お問い合わせいただきありがとうございます。
          <br />
          翌営業日までに担当者よりご連絡いたします。
        </p>
        <a
          href="/"
          className="inline-block px-8 py-3 rounded-lg text-white text-sm font-bold hover:opacity-90 transition-opacity"
          style={{ backgroundColor: "var(--color-primary)", fontFamily: "sans-serif" }}
        >
          トップページへ戻る
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">

      {/* 物件情報 */}
      <div
        className="rounded-2xl p-8"
        style={{ backgroundColor: "var(--color-bg-light)" }}
      >
        <h2
          className="text-lg font-bold mb-6 pb-3 border-b"
          style={{ borderColor: "#ddd", color: "var(--color-primary-dark)" }}
        >
          物件情報
        </h2>

        <div className="flex flex-col gap-6">
          {/* 物件の種類 */}
          <div>
            <FieldLabel label="物件の種類" required />
            <div className="flex flex-wrap gap-3">
              {propertyTypes.map((t) => (
                <label key={t} className="flex items-center gap-2 cursor-pointer" style={{ fontFamily: "sans-serif" }}>
                  <input
                    type="radio"
                    name="propertyType"
                    value={t}
                    checked={form.propertyType === t}
                    onChange={(e) => set("propertyType", e.target.value)}
                    className="w-4 h-4"
                    style={{ accentColor: "var(--color-primary)" }}
                  />
                  <span className="text-sm">{t}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 都道府県 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel label="都道府県" required />
              <select
                value={form.prefecture}
                onChange={(e) => set("prefecture", e.target.value)}
                className={inputClass}
                style={{ ...inputStyle, backgroundColor: "white" }}
                required
              >
                <option value="">選択してください</option>
                {prefectures.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <FieldLabel label="市区町村" required />
              <input
                type="text"
                placeholder="例：千代田区"
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
                className={inputClass}
                style={{ ...inputStyle, backgroundColor: "white" }}
                required
              />
            </div>
          </div>

          {/* 番地 */}
          <div>
            <FieldLabel label="番地・建物名" />
            <input
              type="text"
              placeholder="例：千代田1-1-1 結び目ビル5F"
              value={form.address}
              onChange={(e) => set("address", e.target.value)}
              className={inputClass}
              style={{ ...inputStyle, backgroundColor: "white" }}
            />
          </div>

          {/* 広さ */}
          <div>
            <FieldLabel label="物件の広さ（㎡）" />
            <input
              type="text"
              placeholder="例：65"
              value={form.size}
              onChange={(e) => set("size", e.target.value)}
              className={inputClass}
              style={{ ...inputStyle, backgroundColor: "white", maxWidth: "200px" }}
            />
          </div>
        </div>
      </div>

      {/* お客様情報 */}
      <div
        className="rounded-2xl p-8"
        style={{ backgroundColor: "var(--color-bg-light)" }}
      >
        <h2
          className="text-lg font-bold mb-6 pb-3 border-b"
          style={{ borderColor: "#ddd", color: "var(--color-primary-dark)" }}
        >
          お客様情報
        </h2>

        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel label="お名前" required />
              <input
                type="text"
                placeholder="例：田中 太郎"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                className={inputClass}
                style={{ ...inputStyle, backgroundColor: "white" }}
                required
              />
            </div>
            <div>
              <FieldLabel label="フリガナ" required />
              <input
                type="text"
                placeholder="例：タナカ タロウ"
                value={form.furigana}
                onChange={(e) => set("furigana", e.target.value)}
                className={inputClass}
                style={{ ...inputStyle, backgroundColor: "white" }}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel label="電話番号" required />
              <input
                type="tel"
                placeholder="例：090-1234-5678"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className={inputClass}
                style={{ ...inputStyle, backgroundColor: "white" }}
                required
              />
            </div>
            <div>
              <FieldLabel label="メールアドレス" />
              <input
                type="email"
                placeholder="例：tanaka@example.com"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                className={inputClass}
                style={{ ...inputStyle, backgroundColor: "white" }}
              />
            </div>
          </div>

          {/* 連絡方法 */}
          <div>
            <FieldLabel label="ご希望の連絡方法" required />
            <div className="flex gap-6">
              {["電話", "メール", "どちらでも"].map((m) => (
                <label key={m} className="flex items-center gap-2 cursor-pointer" style={{ fontFamily: "sans-serif" }}>
                  <input
                    type="radio"
                    name="contactMethod"
                    value={m}
                    checked={form.contactMethod === m}
                    onChange={(e) => set("contactMethod", e.target.value)}
                    className="w-4 h-4"
                    style={{ accentColor: "var(--color-primary)" }}
                    required
                  />
                  <span className="text-sm">{m}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ご相談内容 */}
      <div
        className="rounded-2xl p-8"
        style={{ backgroundColor: "var(--color-bg-light)" }}
      >
        <h2
          className="text-lg font-bold mb-6 pb-3 border-b"
          style={{ borderColor: "#ddd", color: "var(--color-primary-dark)" }}
        >
          ご相談内容
        </h2>
        <textarea
          rows={5}
          placeholder="ご相談内容・ご質問などがあればご記入ください。"
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          className={inputClass}
          style={{ ...inputStyle, backgroundColor: "white", resize: "vertical" }}
        />
      </div>

      {/* 個人情報同意 */}
      <label className="flex items-start gap-3 cursor-pointer" style={{ fontFamily: "sans-serif" }}>
        <input
          type="checkbox"
          checked={form.privacy}
          onChange={(e) => set("privacy", e.target.checked)}
          className="w-5 h-5 mt-0.5 flex-shrink-0"
          style={{ accentColor: "var(--color-primary)" }}
          required
        />
        <span className="text-sm text-gray-600 leading-relaxed">
          <a href="#" className="underline" style={{ color: "var(--color-primary)" }}>
            個人情報の取り扱い
          </a>
          に同意する
        </span>
      </label>

      {/* 送信ボタン */}
      <div className="text-center">
        <button
          type="submit"
          className="inline-block px-16 py-4 rounded-full text-white text-base font-bold hover:opacity-90 transition-opacity shadow-md"
          style={{ backgroundColor: "var(--color-primary-dark)", fontFamily: "sans-serif", minWidth: "280px" }}
        >
          無料査定を申し込む
        </button>
        <p className="text-xs text-gray-500 mt-3" style={{ fontFamily: "sans-serif" }}>
          ※ 査定は完全無料です。しつこい営業は一切行いません。
        </p>
      </div>
    </form>
  );
}
