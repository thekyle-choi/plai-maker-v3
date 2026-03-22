import "./globals.css";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PLAI MAKER",
  description: "구조화된 JSON 데이터를 자동 레이아웃 플로우 차트로 렌더링하는 도구",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
