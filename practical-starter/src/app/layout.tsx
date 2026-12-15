import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Next.js 실기 연습" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header>
          <nav aria-label="주 메뉴">
            <Link href="/">홈</Link>
            <Link href="/posts">게시글</Link>
            <Link href="/client-posts">클라이언트 조회</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
