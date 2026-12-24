"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { Language } from "./language";

const container = "mx-auto w-[calc(100%-36px)] max-w-[520px] min-[701px]:w-[calc(100%-48px)] min-[701px]:max-w-[1120px]";
const photos = [
  {
    src: "/images/clinic-hallway.jpg",
    alt: { ko: "한의원 내부 복도와 진료 공간", en: "Clinic hallway leading to treatment rooms" },
    label: "CLINIC INTERIOR",
    title: { ko: "한의원 내부", en: "Clinic Interior" },
    description: { ko: "진료 공간으로 이어지는 한의원 내부 복도입니다.", en: "A hallway leading to the clinic's treatment rooms." },
  },
  {
    src: "/images/treatment-room.jpg",
    alt: { ko: "커튼으로 구분된 치료실", en: "Treatment room separated by curtains" },
    label: "TREATMENT ROOM",
    title: { ko: "치료실", en: "Treatment Room" },
    description: { ko: "커튼으로 구분된 한의원 치료 공간입니다.", en: "A treatment area with curtains for privacy." },
  },
  {
    src: "/images/massage-chair.jpg",
    alt: { ko: "한의원 내부의 안마 의자", en: "Massage chair in the clinic" },
    label: "REST AREA",
    title: { ko: "안마 의자", en: "Massage Chair" },
    description: { ko: "한의원 내부에 마련된 안마 의자입니다.", en: "A massage chair available in the clinic." },
  },
  {
    src: "/images/therapy-equipment.jpg",
    alt: { ko: "진료에 사용하는 의료 장비", en: "Medical equipment used for treatment" },
    label: "MEDICAL EQUIPMENT",
    title: { ko: "진료 장비", en: "Treatment Equipment" },
    description: { ko: "진료 공간에서 사용하는 의료 장비입니다.", en: "Equipment used in the clinic's treatment rooms." },
  },
  {
    src: "/images/consultation-room.jpg",
    alt: { ko: "책장과 책상이 있는 상담 공간", en: "Consultation room with shelves and a desk" },
    label: "CONSULTATION ROOM",
    title: { ko: "상담 공간", en: "Consultation Room" },
    description: { ko: "책장과 책상이 마련된 상담 공간입니다.", en: "A consultation room furnished with shelves and a desk." },
  },
  {
    src: "/images/ultrasound-room.jpg",
    alt: { ko: "초음파 진료 장비가 있는 진료실", en: "Examination room with ultrasound equipment" },
    label: "EXAMINATION ROOM",
    title: { ko: "진료실", en: "Examination Room" },
    description: { ko: "초음파 진료 장비가 있는 진료실입니다.", en: "An examination room equipped with an ultrasound system." },
  },
  {
    src: "/images/medical-device.jpg",
    alt: { ko: "진료 장비의 세부 모습", en: "Close-up of clinic equipment" },
    label: "MEDICAL EQUIPMENT",
    title: { ko: "의료 장비", en: "Medical Equipment" },
    description: { ko: "한의원에서 사용하는 진료 장비를 살펴보세요.", en: "Take a closer look at equipment used in the clinic." },
  },
  {
    src: "/images/clinic-certificates.jpg",
    alt: { ko: "한의원 내부에 전시된 수료증과 인증서", en: "Certificates and credentials displayed in the clinic" },
    label: "CREDENTIALS",
    title: { ko: "수료증과 인증서", en: "Certificates & Credentials" },
    description: { ko: "한의원 내부에 전시된 수료증과 인증서입니다.", en: "Certificates and credentials on display in the clinic." },
  },
];

export default function ClinicGallery({ language }: { language: Language }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplayEnabled, setIsAutoplayEnabled] = useState(true);
  const activePhoto = photos[activeIndex];
  const currentNumber = String(activeIndex + 1).padStart(2, "0");

  useEffect(() => {
    if (!isAutoplayEnabled) return;

    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % photos.length);
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, isAutoplayEnabled]);

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + photos.length) % photos.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % photos.length);
  }

  return (
    <section id="clinic" className="scroll-mt-[72px] min-[701px]:scroll-mt-[88px] bg-[#f5f0e7] py-[76px] min-[701px]:py-[112px]">
      <div className={container}>
        <div className="mb-8 min-[701px]:mb-11 min-[701px]:flex min-[701px]:items-end min-[701px]:justify-between">
          <div className="max-w-xl">
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#96703b]">OUR CLINIC <span className="mx-1 text-[#c49a52]">/</span> SPACE TOUR</div>
            <h2 className="mt-3 text-[clamp(32px,4vw,46px)] leading-[1.2] font-medium tracking-[-0.065em]">{language === "ko" ? "한의원 둘러보기" : "Explore Our Clinic"}</h2>
            <p className="mt-3 text-sm leading-6 text-[#786d61]">
              {language === "ko" ? "편안한 진료를 위한 경희바른한의원의 공간을 사진으로 만나보세요." : "Take a look at the welcoming spaces at Kyunghee Bareun Clinic."}
            </p>
          </div>
          <div className="mt-5 flex items-center gap-3 min-[701px]:mt-0 min-[701px]:pb-1">
            <span className="h-px w-9 bg-[#c49a52]" aria-hidden="true" />
            <span className="text-[10px] font-bold tracking-[0.14em] text-[#8b7757]">GOCHEOK · SEOUL</span>
          </div>
        </div>

        <div className="overflow-hidden border border-[#d9d4c9] bg-[#3a3028] text-white shadow-[0_28px_80px_#382e2626]">
          <div className="grid min-[900px]:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.75fr)]">
            <figure className="group relative aspect-[1.15/1] min-h-[300px] overflow-hidden bg-[#382e26] min-[701px]:min-h-[400px] min-[900px]:aspect-auto min-[900px]:min-h-[560px]">
              <Image
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt[language]}
                width={1152}
                height={768}
                unoptimized
                className="gallery-slide-enter absolute inset-0 size-full object-cover transition-transform duration-1000 group-hover:scale-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211914]/85 via-[#30261f]/5 to-[#30261f]/25" aria-hidden="true" />
              <div className="absolute inset-x-5 top-5 flex items-start justify-between min-[701px]:inset-x-8 min-[701px]:top-8">
                <span className="border border-white/30 bg-[#302720]/35 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-white backdrop-blur-sm">
                  {activePhoto.label}
                </span>
                <span className="text-xs font-medium tabular-nums tracking-[0.12em] text-white/80">
                  {currentNumber}<span className="mx-1 text-white/45">/</span>{String(photos.length).padStart(2, "0")}
                </span>
              </div>
              <figcaption className="absolute inset-x-5 bottom-6 text-white min-[701px]:inset-x-8 min-[701px]:bottom-9">
                <span className="mb-2 block text-[10px] font-medium tracking-[0.14em] text-white/65">KYUNGHEE BAREUN CLINIC</span>
                <h3 className="text-[clamp(27px,4vw,42px)] leading-tight font-medium tracking-[-0.055em]">{activePhoto.title[language]}</h3>
              </figcaption>
            </figure>

            <div className="flex min-h-[340px] flex-col p-6 min-[701px]:p-8 min-[900px]:p-9">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#c49a52]">FACILITY GUIDE</span>
                <span className="text-[10px] font-bold tracking-[0.12em] text-white/50">SPACE <span className="text-[#c49a52]">08</span></span>
              </div>
              <div className="mt-5 h-px bg-white/15">
                <div className="h-px bg-[#c49a52] transition-[width] duration-500" style={{ width: `${((activeIndex + 1) / photos.length) * 100}%` }} />
              </div>

              <div className="mt-8" aria-live={isAutoplayEnabled ? "off" : "polite"}>
                <p className="text-[10px] font-semibold tracking-[0.15em] text-[#c49a52]">{activePhoto.label}</p>
                <h3 className="mt-3 text-2xl leading-tight font-medium tracking-[-0.045em]">{activePhoto.title[language]}</h3>
                <p className="mt-4 text-sm leading-7 text-white/65">{activePhoto.description[language]}</p>
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-white/15 pt-5">
                <p className="text-[10px] tracking-[0.08em] text-white/50">{language === "ko" ? "사진을 넘겨 공간을 살펴보세요" : "Browse the photos to explore the clinic"}</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="grid size-10 place-items-center border border-white/25 text-white transition-colors hover:border-[#c49a52] hover:bg-[#c49a52] hover:text-[#382e26]"
                    aria-label={isAutoplayEnabled
                      ? (language === "ko" ? "자동 재생 일시정지" : "Pause slideshow")
                      : (language === "ko" ? "자동 재생 시작" : "Resume slideshow")}
                    aria-pressed={!isAutoplayEnabled}
                    onClick={() => setIsAutoplayEnabled((enabled) => !enabled)}
                  >
                    {isAutoplayEnabled ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    className="grid size-10 place-items-center border border-white/25 text-white transition-colors hover:border-[#c49a52] hover:bg-[#c49a52] hover:text-[#382e26]"
                    aria-label={language === "ko" ? "이전 사진" : "Previous photo"}
                    onClick={showPrevious}
                  >
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="grid size-10 place-items-center bg-[#c49a52] text-[#382e26] transition-colors hover:bg-[#d5b16b]"
                    aria-label={language === "ko" ? "다음 사진" : "Next photo"}
                    onClick={showNext}
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-[#322820] px-4 py-4 min-[701px]:px-6 min-[701px]:py-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[9px] font-bold tracking-[0.16em] text-white/65">EXPLORE THE SPACE</span>
              <span className="text-[9px] tracking-[0.08em] text-white/40">{language === "ko" ? "공간 사진 선택" : "Choose a photo"}</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 min-[900px]:grid min-[900px]:grid-cols-8 min-[900px]:gap-3 min-[900px]:overflow-visible" role="group" aria-label={language === "ko" ? "공간 사진 선택" : "Choose a clinic photo"}>
              {photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`group/thumb w-[98px] shrink-0 overflow-hidden border text-left transition-colors min-[900px]:w-auto min-[900px]:shrink ${
                    index === activeIndex ? "border-[#c49a52] bg-white/10" : "border-white/10 bg-white/[0.03] hover:border-white/35"
                  }`}
                  aria-label={language === "ko" ? `${index + 1}번 사진: ${photo.title.ko}` : `Photo ${index + 1}: ${photo.title.en}`}
                  aria-pressed={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="relative block aspect-[1.55/1] overflow-hidden">
                    <Image src={photo.src} alt="" width={210} height={140} unoptimized className="size-full object-cover transition-transform duration-500 group-hover/thumb:scale-105" />
                    <span className="absolute top-1.5 left-1.5 bg-[#302720]/70 px-1.5 py-0.5 text-[8px] font-semibold tabular-nums text-white">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="block truncate px-2 py-2 text-[9px] font-semibold text-white/75">{photo.title[language]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
