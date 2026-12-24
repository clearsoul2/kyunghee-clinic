"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const container = "mx-auto w-[calc(100%-36px)] max-w-[520px] min-[701px]:w-[calc(100%-48px)] min-[701px]:max-w-[1120px]";
const bookingUrl = "https://m.booking.naver.com/booking/13/bizes/1636947";
const external = { target: "_blank", rel: "noopener noreferrer" };

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 0);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 text-white transition-colors duration-300 ${
        isScrolled
          ? "border-b border-white/10 bg-[#111312]/95 shadow-[0_4px_20px_#0000001a] backdrop-blur"
          : "border-b border-transparent bg-[#0e0d12]"
      }`}
    >
      <nav className={`${container} flex min-h-[72px] items-center justify-between gap-2 min-[701px]:min-h-[88px] min-[701px]:gap-4`} aria-label="주 메뉴">
        <a className="shrink-0 no-underline" href="#home" aria-label="경희바른한의원 홈" onClick={() => setIsMenuOpen(false)}>
          <Image src="/images/logo-horizontal.png" alt="경희바른한의원" width={300} height={75} priority unoptimized className="h-[32px] w-auto object-contain min-[400px]:h-[36px] min-[701px]:h-[60px]" />
        </a>
        <div className="flex items-center gap-1.5 text-[11px] font-bold min-[701px]:gap-2 min-[1050px]:gap-[26px] min-[1050px]:text-sm">
          <div className="hidden items-center gap-[26px] min-[1050px]:flex">
            <a className="whitespace-nowrap no-underline" href="#doctor">원장 소개</a>
            <a className="whitespace-nowrap no-underline" href="#clinic">한의원 둘러보기</a>
            <a className="whitespace-nowrap no-underline" href="#visit">진료시간 · 오시는 길</a>
            <a className="whitespace-nowrap no-underline" href="#news">경희바른한의원 소식</a>
          </div>
          <a className="whitespace-nowrap rounded-full bg-[#c89b52] px-2.5 py-[7px] text-[10px] text-[#172f28] no-underline transition-colors hover:bg-[#d9b56f] min-[701px]:px-4 min-[701px]:py-[10px] min-[701px]:text-[11px] min-[1050px]:text-sm" href={bookingUrl} {...external}>예약하기</a>
          <a className="hidden whitespace-nowrap rounded-full border border-white/40 px-3 py-[8px] no-underline min-[701px]:inline-flex min-[701px]:px-4 min-[701px]:py-[10px] min-[1050px]:text-sm" href="tel:0220660312">전화 문의</a>
          <button
            type="button"
            className="grid size-9 shrink-0 place-items-center border border-white/30 text-white transition-colors hover:border-[#d9b56f] hover:text-[#d9b56f] min-[1050px]:hidden"
            aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-site-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div id="mobile-site-menu" className={`${isMenuOpen ? "block" : "hidden"} border-t border-white/10 bg-[#111312]/98 shadow-[0_12px_24px_#00000026] min-[1050px]:hidden`}>
        <nav className={`${container} grid grid-cols-2 gap-x-5 py-2`} aria-label="모바일 주 메뉴">
          {[
            ["원장 소개", "#doctor"],
            ["한의원 둘러보기", "#clinic"],
            ["진료시간 · 오시는 길", "#visit"],
            ["경희바른한의원 소식", "#news"],
          ].map(([label, href]) => (
            <a
              key={href}
              className="flex min-h-12 items-center border-b border-white/10 text-xs font-semibold text-white/85 no-underline transition-colors hover:text-[#d9b56f]"
              href={href}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
