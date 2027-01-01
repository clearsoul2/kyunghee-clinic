"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUp, Menu, X } from "lucide-react";
import type { Language } from "./language";

const container = "mx-auto w-[calc(100%-36px)] max-w-[520px] min-[701px]:w-[calc(100%-48px)] min-[701px]:max-w-[1120px]";
const bookingUrl = "https://m.booking.naver.com/booking/13/bizes/1636947";
const external = { target: "_blank", rel: "noopener noreferrer" };

function LanguageSelector({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full border border-[#e4dacb] bg-[#f7f3eb] p-1"
      role="group"
      aria-label={language === "ko" ? "언어 선택" : "Choose language"}
    >
      <button
        type="button"
        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9f783f] ${
          language === "ko" ? "bg-[#c49a52] text-[#382e26] shadow-sm" : "text-[#76695b] hover:text-[#382e26]"
        }`}
        aria-label={language === "ko" ? "한국어" : "Korean"}
        aria-pressed={language === "ko"}
        onClick={() => onLanguageChange("ko")}
      >
        KO
      </button>
      <button
        type="button"
        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9f783f] ${
          language === "en" ? "bg-[#c49a52] text-[#382e26] shadow-sm" : "text-[#76695b] hover:text-[#382e26]"
        }`}
        aria-label={language === "ko" ? "영어" : "English"}
        aria-pressed={language === "en"}
        onClick={() => onLanguageChange("en")}
      >
        EN
      </button>
    </div>
  );
}

export default function SiteHeader({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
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
    <>
      <header
        className={`sticky top-0 z-50 text-white transition-colors duration-300 motion-reduce:transition-none ${
          isScrolled
            ? "border-b border-white/10 bg-[#45382f]/95 shadow-[0_4px_20px_#00000026] backdrop-blur"
            : "border-b border-transparent bg-[#302720]"
        }`}
      >
        <nav className={`${container} flex min-h-[72px] items-center justify-between gap-2 min-[701px]:min-h-[88px] min-[701px]:gap-4`} aria-label={language === "ko" ? "주 메뉴" : "Main menu"}>
          <a className="shrink-0 no-underline" href="#top" aria-label={language === "ko" ? "경희바른한의원 홈" : "Kyunghee Bareun Clinic home"} onClick={() => setIsMenuOpen(false)}>
            <Image src="/images/clinic-logo.png" alt={language === "ko" ? "경희바른한의원" : "Kyunghee Bareun Korean Medicine Clinic"} width={1966} height={444} priority unoptimized className="h-[30px] w-auto object-contain brightness-0 invert min-[400px]:h-[34px] min-[701px]:h-[54px]" />
          </a>
          <div className="flex items-center gap-1.5 text-[11px] font-bold min-[701px]:gap-2 min-[1050px]:gap-3 min-[1280px]:gap-[26px] min-[1050px]:text-sm">
            <div className="hidden items-center gap-[26px] min-[1050px]:flex">
              <a className="whitespace-nowrap no-underline" href="#doctor">{language === "ko" ? "원장 소개" : "Our Director"}</a>
              <a className="whitespace-nowrap no-underline" href="#clinic">{language === "ko" ? "한의원 둘러보기" : "Clinic Tour"}</a>
              <a className="whitespace-nowrap no-underline" href="#visit">{language === "ko" ? "진료시간 · 오시는 길" : "Hours & Directions"}</a>
              <a className="whitespace-nowrap no-underline" href="#news">{language === "ko" ? "경희바른한의원 소식" : "News"}</a>
            </div>
            <div className="hidden min-[1050px]:block">
              <LanguageSelector language={language} onLanguageChange={onLanguageChange} />
            </div>
            <a className="whitespace-nowrap rounded-full bg-[#c49a52] px-2.5 py-[7px] text-[10px] text-[#382e26] no-underline transition-colors hover:bg-[#d5b16b] min-[701px]:px-4 min-[701px]:py-[10px] min-[701px]:text-[11px] min-[1050px]:text-sm" href={bookingUrl} {...external}>{language === "ko" ? "예약하기" : "Book a Visit"}</a>
            <a className="hidden whitespace-nowrap rounded-full border border-white/40 px-3 py-[8px] text-white no-underline transition-colors hover:border-[#c49a52] min-[701px]:inline-flex min-[701px]:px-4 min-[701px]:py-[10px] min-[1050px]:text-sm" href="tel:0220660312">{language === "ko" ? "전화 문의" : "Call Us"}</a>
            <button
              type="button"
              className="grid size-9 shrink-0 place-items-center border border-white/40 text-white transition-colors hover:border-[#c49a52] hover:text-[#d5b16b] min-[1050px]:hidden"
              aria-label={isMenuOpen ? (language === "ko" ? "메뉴 닫기" : "Close menu") : (language === "ko" ? "메뉴 열기" : "Open menu")}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-site-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>
        <div id="mobile-site-menu" className={`${isMenuOpen ? "block" : "hidden"} border-t border-[#e8dfd2] bg-white shadow-[0_12px_24px_#382e2617] min-[1050px]:hidden`}>
          <div className={`${container} flex items-center justify-between border-b border-[#e8dfd2] py-2.5 min-[1050px]:hidden`}>
            <span className="text-[10px] font-semibold tracking-[0.08em] text-[#76695b]">{language === "ko" ? "언어" : "LANGUAGE"}</span>
            <LanguageSelector language={language} onLanguageChange={onLanguageChange} />
          </div>
          <nav className={`${container} grid grid-cols-2 gap-x-5 py-2`} aria-label={language === "ko" ? "모바일 주 메뉴" : "Mobile menu"}>
            {[
              [language === "ko" ? "원장 소개" : "Our Director", "#doctor"],
              [language === "ko" ? "한의원 둘러보기" : "Clinic Tour", "#clinic"],
              [language === "ko" ? "진료시간 · 오시는 길" : "Hours & Directions", "#visit"],
              [language === "ko" ? "경희바른한의원 소식" : "News", "#news"],
            ].map(([label, href]) => (
              <a
                key={href}
                className="flex min-h-12 items-center border-b border-[#eee8df] text-xs font-semibold text-[#382e26]/85 no-underline transition-colors hover:text-[#96703b]"
                href={href}
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <a
        className="fixed right-5 bottom-[5.5rem] z-[60] grid size-12 place-items-center rounded-full border border-white/60 bg-[#c49a52] text-[#382e26] shadow-[0_6px_24px_#382e2633] transition-colors hover:bg-[#d5b16b] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#9f783f] min-[701px]:right-7 min-[1280px]:bottom-7"
        href="#top"
        aria-label={language === "ko" ? "맨 위로 이동" : "Back to top"}
        title={language === "ko" ? "맨 위로 이동" : "Back to top"}
      >
        <ArrowUp size={21} strokeWidth={2.25} aria-hidden="true" />
      </a>
    </>
  );
}
