import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "경희바른한의원 | 고척동",
  description: "서울 구로구 고척동 경희바른한의원의 진료시간과 위치, 원장 소개를 안내합니다.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
