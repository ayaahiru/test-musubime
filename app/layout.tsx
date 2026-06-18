import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "結び目不動産 | 共有持分・底地権・借地権の買取専門",
  description: "共有持分・底地権・借地権の「売れない不安」を、「売れる安心」へ。あなたのペースで、次の一歩をお手伝いします。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
