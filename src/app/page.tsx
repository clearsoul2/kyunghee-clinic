"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, CalendarDays, Camera, Clock3, MapPin, Phone, Star } from "lucide-react";
import ClinicGallery from "./clinic-gallery";
import ClinicNews from "./clinic-news";
import type { Language } from "./language";
import SiteHeader from "./site-header";

const container = "mx-auto w-[calc(100%-36px)] max-w-[520px] min-[701px]:w-[calc(100%-48px)] min-[701px]:max-w-[1120px]";
const eyebrow = "text-xs font-extrabold tracking-[0.14em] text-[#5a4835]";
const button = "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#5a4835] px-[23px] py-3 text-sm font-bold text-[#5a4835] no-underline";
const heading = "mt-2 text-[clamp(28px,3.2vw,40px)] leading-[1.35] tracking-[-0.06em]";
const external = { target: "_blank", rel: "noopener noreferrer" };
const bookingUrl = "https://m.booking.naver.com/booking/13/bizes/1636947";
const blogUrl = "https://blog.naver.com/verybareun";
const instagramUrl = "https://www.instagram.com/kyungheebareun_gocheok/";
const reviewsUrl = "https://m.place.naver.com/hospital/21667180/review/visitor";
export default function Home() {
  const [language, setLanguage] = useState<Language>("ko");
  const isEnglish = language === "en";

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = language === "en" ? "Kyunghee Bareun Clinic | Gocheok-dong" : "경희바른한의원 | 고척동";
  }, [language]);

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
  }

  return (
    <>
      <div id="top">
        <SiteHeader language={language} onLanguageChange={changeLanguage} />

        <main id="home">
        <section className="overflow-hidden bg-[#302720] text-white">
          <div className={`${container} grid min-[701px]:min-h-[680px] min-[701px]:grid-cols-[1fr_0.88fr] min-[701px]:items-center min-[701px]:gap-16`}>
            <div className="pt-[58px] pb-8 min-[701px]:py-16">
              <div className={`${eyebrow} text-[#c49a52]`}>GOCHEOK · KYUNGHEE BAREUN</div>
              <h1 className="my-[24px] text-[39px] leading-[1.35] font-semibold tracking-[-0.07em] min-[701px]:text-[clamp(40px,4.5vw,62px)]">
                {isEnglish ? <>Your local Korean medicine clinic<br />in Gocheok-dong</> : <>고척동에서 만나는<br />경희바른한의원</>}
              </h1>
              <p className="text-base leading-[1.9] text-white/65">
                {isEnglish ? <>We provide attentive care in a welcoming setting.<br />Check our hours and location before your visit.</> : <>편안한 분위기에서 정성껏 진료하겠습니다.<br />진료시간과 위치를 확인하고 방문해 주세요.</>}
              </p>
              <div className="mt-[33px] flex flex-wrap gap-2.5">
                <a className={`${button} border-[#c49a52] bg-[#c49a52] text-[#30261f]`} href={bookingUrl} {...external}>{isEnglish ? "Book on Naver" : "네이버 예약하기"} <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a className={`${button} border-white/35 text-white`} href="tel:0220660312">{isEnglish ? "Call the Clinic" : "전화 문의하기"} <Phone size={15} aria-hidden="true" /></a>
                <a className={`${button} border-white/35 text-white`} href={reviewsUrl} {...external}>
                  <Star size={15} className="text-[#c49a52]" aria-hidden="true" />
                  {isEnglish ? "Read Reviews" : "네이버 리뷰 보기"}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#c49a52]">CLINIC DIRECTOR</span>
                <span className="h-4 w-px bg-white/20" aria-hidden="true" />
                <span className="text-sm text-white/65">{isEnglish ? "Hwanseok Jeon" : "전환석"} <strong className="ml-1 font-medium text-white/90">{isEnglish ? "Clinic Director" : "대표원장"}</strong></span>
              </div>
            </div>
            <div className="relative mx-auto mt-5 w-[78%] max-w-[360px] min-[701px]:mt-0 min-[701px]:w-full min-[701px]:max-w-[460px] min-[701px]:self-end">
              <Image src="/images/director-cutout.png" alt={isEnglish ? "Hwanseok Jeon, director of Kyunghee Bareun Clinic" : "경희바른한의원 전환석 대표원장"} width={1060} height={1484} priority unoptimized className="relative z-10 aspect-[0.714] w-full object-contain object-bottom" />
            </div>
          </div>
        </section>

        <section id="doctor" className="scroll-mt-[72px] min-[701px]:scroll-mt-[88px] bg-[#fcfaf6] py-[75px] min-[701px]:py-[110px]">
          <div className={container}>
            <div className="grid gap-12 min-[900px]:grid-cols-[0.72fr_1.28fr] min-[900px]:gap-[72px]">
              <div className="flex flex-col justify-between">
                <div>
                  <div className={`${eyebrow} text-[#96703b]`}>01 / DIRECTOR PROFILE</div>
                  <h2 className="mt-7 text-[clamp(42px,5.4vw,62px)] leading-[1.1] font-medium tracking-[-0.07em]">{isEnglish ? "Hwanseok Jeon" : "전환석"}</h2>
                  <p className="mt-3 text-lg font-semibold tracking-[-0.04em] text-[#5a4835]">{isEnglish ? "Director, Kyunghee Bareun Clinic" : "경희바른한의원 대표원장"}</p>
                  <div className="mt-7 h-px w-12 bg-[#c49a52]" />
                  <p className="mt-6 max-w-[340px] text-sm leading-7 text-[#786d61]">{isEnglish ? "Education, professional experience, advanced training, and society memberships." : "학력과 주요 경력, 전문 교육 및 학회 활동을 소개합니다."}</p>
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-[#d9d4c9] pt-4 text-[10px] font-bold tracking-[0.14em] text-[#8b7757]">
                  <span>KYUNGHEE BAREUN CLINIC</span>
                  <span>GOCHEOK · SEOUL</span>
                </div>
              </div>
              <div className="grid gap-10 min-[701px]:grid-cols-2 min-[701px]:gap-8">
                <article className="border-t border-[#bcae93] pt-5">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-[#96703b]">02 / CAREER</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em]">{isEnglish ? "Education & Experience" : "학력 및 주요 경력"}</h3>
                  <ul className="mt-4 divide-y divide-[#e8e4da]">
                    <li className="py-4">
                      <span className="block text-[11px] font-semibold text-[#96703b]">{isEnglish ? "Education" : "학력"}</span>
                      <span className="mt-1 block text-sm font-semibold">{isEnglish ? "College of Korean Medicine, Kyung Hee University" : "경희대학교 한의학과"}</span>
                      <span className="mt-0.5 block text-xs text-[#786d61]">{isEnglish ? "Master's degree in Korean Medicine (Pharmacology)" : "한의학 석사 (약리학교실)"}</span>
                      <span className="mt-2 block text-xs leading-5 text-[#665b4f]">{isEnglish ? "Master's thesis: Effects of a Baeksuo and Heukpo mixture on osteoblast activity in ovariectomized mice (translated title)" : "석사 논문: 난소적출 생쥐에서 백수오와 흑포 혼합물의 조골세포 활성에 미치는 영향"}</span>
                    </li>
                    <li className="py-4">
                      <span className="block text-[11px] font-semibold text-[#96703b]">{isEnglish ? "Previous Experience" : "이전 경력"}</span>
                      <span className="mt-1 block text-sm leading-6 text-[#665b4f]">{isEnglish ? "Former Clinical Director, Amiyul Korean Medicine Clinic" : "전 아미율한의원 진료원장"}</span>
                    </li>
                    <li className="py-4">
                      <span className="block text-[11px] font-semibold text-[#96703b]">{isEnglish ? "Previous Experience" : "이전 경력"}</span>
                      <span className="mt-1 block text-sm leading-6 text-[#665b4f]">{isEnglish ? "Former Clinical Director, Kyunghee Bareun Clinic" : "전 경희바른한의원 진료원장"}</span>
                    </li>
                    <li className="py-4">
                      <span className="block text-[11px] font-semibold text-[#96703b]">{isEnglish ? "Current Position" : "현재"}</span>
                      <span className="mt-1 block text-sm leading-6 text-[#665b4f]">{isEnglish ? "Director, Kyunghee Bareun Clinic" : "현 경희바른한의원 대표원장"}</span>
                    </li>
                  </ul>
                </article>
                <article className="border-t border-[#bcae93] pt-5">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-[#96703b]">03 / TRAINING</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em]">{isEnglish ? "Advanced Training" : "전문 교육 및 학회 활동"}</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-6 text-[#665b4f]">
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Chuna Manual Medicine Society Advanced Workshop, M1 completed" : "척추신경추나의학회 정규워크숍 심화과정 M1 수료"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Chuna Medicine Academy, 22nd Regular Workshop completed" : "추나의학 아카데미 제22기 정규워크숍 수료"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Team Doctor Program, Korean Society of Sports Medicine (Korean Medicine) completed" : "대한스포츠한의학회 팀닥터 프로그램 수료"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Society of Sports Korean Medicine 2017 Team Doctor Practical Treatment Program completed" : "대한스포츠한의학회 2017 팀닥터 실전치료 프로그램 수료"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Korean Immunopharmacopuncture Society continuing education completed" : "대한면역약침학회 정기교육과정 수료"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Academy for Korean Medicine Pediatrics and Adolescents completed" : "한방소아청소년과 전문가 아카데미 수료"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Korean Medicine Obesity Society training course completed" : "한방비만학회 연수강좌 전 교육과정 이수"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Clinical Pharmacopuncture Society skinbooster MIZU Expert course completed" : "임상약침학회 스킨부스터 미주 전문가 과정 수료"}</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#c49a52]" aria-hidden="true" />{isEnglish ? "Korean Medical Imaging Association certification in musculoskeletal ultrasound" : "대한한의영상학회 근골격계 초음파 인증의"}</li>
                  </ul>
                  <div className="mt-7 border-t border-[#e8e4da] pt-5">
                    <span className="block text-[11px] font-semibold text-[#96703b]">{isEnglish ? "Professional Memberships" : "학회 회원"}</span>
                    <p className="mt-2 text-sm leading-6 text-[#665b4f]">{isEnglish ? "Chuna Manual Medicine Society · Korean Society of Sports Medicine (Korean Medicine) · Korean Immunopharmacopuncture Society" : "척추신경추나의학회 · 대한스포츠한의학회 · 대한면역약침학회"}</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <ClinicGallery language={language} />

        <section id="visit" className="scroll-mt-[72px] min-[701px]:scroll-mt-[88px] bg-[#382e26] py-[70px] text-white min-[701px]:py-[105px]">
          <div className={container}>
            <div className="mb-9 min-[701px]:mb-12">
              <div className={`${eyebrow} text-[#d7c7a8]`}>VISIT INFORMATION</div>
              <h2 className={`${heading} mt-2`}>{isEnglish ? "Hours & Visiting Information" : "진료와 방문 안내"}</h2>
              <p className="mt-3 text-sm text-[#e2d7c5]">{isEnglish ? "Please check our hours and location before visiting." : "방문 전 진료시간과 위치를 확인해 주세요."}</p>
            </div>
            <div className="grid gap-4 min-[900px]:grid-cols-2 min-[900px]:gap-6">
              <article className="border border-white/10 bg-white/[0.035] p-6 min-[701px]:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#c49a52]">01 / CLINIC HOURS</span>
                  <Clock3 size={20} className="text-[#c49a52]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.05em]">{isEnglish ? "Clinic Hours" : "진료시간 안내"}</h3>
                <table className="mt-5 w-full border-collapse text-sm" aria-label={isEnglish ? "Weekly clinic hours" : "요일별 진료시간"}>
                  <tbody>
                    {(isEnglish
                      ? [["Mon · Wed · Fri", "10:00 – 20:00"], ["Tue · Thu", "10:00 – 19:30"], ["Saturday", "09:30 – 14:30"], ["Sunday", "Closed"]]
                      : [["월 · 수 · 금", "10:00 – 20:00"], ["화 · 목", "10:00 – 19:30"], ["토요일", "09:30 – 14:30"], ["일요일", "휴진"]]
                    ).map(([day, time]) => (
                      <tr key={day} className="border-b border-white/10">
                        <th scope="row" className="py-3.5 text-left font-normal text-[#e2d7c5]">{day}</th>
                        <td className="py-3.5 text-right font-semibold whitespace-nowrap">{time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-5 grid gap-2 border-l-2 border-[#c49a52] bg-white/[0.035] px-4 py-3 min-[701px]:grid-cols-2 min-[701px]:items-center">
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.12em] text-[#c49a52]">LUNCH TIME</span>
                    <p className="mt-0.5 text-sm font-semibold">13:00 – 14:00</p>
                  </div>
                  <p className="text-xs leading-5 text-[#e2d7c5]">{isEnglish ? "No lunch break on Saturdays." : "토요일은 점심시간 없이 진료합니다."}</p>
                </div>
              </article>

              <article className="border border-white/10 bg-white/[0.035] p-6 min-[701px]:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-[#c49a52]">02 / LOCATION</span>
                  <MapPin size={20} className="text-[#c49a52]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.05em]">{isEnglish ? "Location" : "오시는 길"}</h3>
                <div className="mt-5 border-y border-white/10 py-5">
                  <span className="text-[10px] font-bold tracking-[0.12em] text-[#d7c7a8]">ADDRESS</span>
                  <p className="mt-2 text-base leading-7 font-semibold">{isEnglish ? "2F, 3 Gyeongin-ro 47da-gil, Guro-gu, Seoul" : "서울시 구로구 경인로 47다길 3, 2층"}</p>
                  <p className="mt-1 text-xs text-[#e2d7c5]">{isEnglish ? "Lot address: 2F, 46-66 Gocheok-dong, Guro-gu, Seoul" : "지번 서울 구로구 고척동 46-66, 2층"}</p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <a className="inline-flex items-center gap-2 text-sm font-semibold text-white no-underline" href="tel:0220660312">
                    <Phone size={16} className="text-[#c49a52]" aria-hidden="true" />
                    02-2066-0312
                  </a>
                  <span className="text-xs text-[#d7c7a8]">{isEnglish ? "Call us" : "전화 문의"}</span>
                </div>
                <a
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-between border border-[#c49a52]/55 bg-[#c49a52] px-4 text-sm font-bold text-[#382e26] no-underline transition-colors hover:bg-[#d5b16b]"
                  href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%20%EA%B5%AC%EB%A1%9C%EA%B5%AC%20%EA%B3%A0%EC%B2%99%EB%8F%99%2046-66"
                  {...external}
                >
                  {isEnglish ? "View on Naver Map" : "네이버 지도에서 위치 확인"}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        <ClinicNews language={language} />
        </main>
      </div>
      <footer className="relative overflow-hidden border-t border-[#c49a52]/35 bg-[#32271f] pt-12 pb-[104px] text-white min-[701px]:pt-16 min-[1280px]:pb-12">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c49a52]/80 to-transparent" aria-hidden="true" />
        <div className={container}>
          <div className="grid gap-9 min-[900px]:grid-cols-[0.8fr_1.2fr] min-[900px]:gap-16">
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-[0.18em] text-[#c49a52]">KYUNGHEE BAREUN CLINIC</span>
              <h2 className="mt-4 text-3xl font-medium tracking-[-0.06em]">{isEnglish ? "Kyunghee Bareun Clinic" : "경희바른한의원"}</h2>
              <p className="mt-3 max-w-sm text-sm leading-7 text-white/60">{isEnglish ? "Check our hours and location, or get in touch with us." : "진료시간과 위치를 확인하고, 편하게 문의해 주세요."}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a className="inline-flex min-h-11 items-center gap-2 bg-[#c49a52] px-4 text-xs font-bold text-[#382e26] no-underline transition-colors hover:bg-[#d5b16b]" href={bookingUrl} {...external}>
                  {isEnglish ? "Book on Naver" : "네이버 예약하기"} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a className="inline-flex min-h-11 items-center gap-2 border border-white/25 px-4 text-xs font-bold text-white no-underline transition-colors hover:border-white/60 hover:bg-white/5" href="tel:0220660312">
                  <Phone size={14} aria-hidden="true" /> {isEnglish ? "Call Us" : "전화 문의"}
                </a>
              </div>
            </div>

            <div className="border border-white/10 bg-white/[0.035] p-5 min-[701px]:p-7">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-sm font-semibold tracking-[-0.02em]">{isEnglish ? "Business Details" : "사업자 정보"}</h3>
                <span className="text-[9px] font-bold tracking-[0.16em] text-[#c49a52]">BUSINESS DETAILS</span>
              </div>
              <dl className="grid grid-cols-1 gap-y-4 min-[400px]:grid-cols-2 min-[400px]:gap-x-5 min-[400px]:gap-y-5">
                <div className="border-t border-white/10 pt-3">
                  <dt className="text-[10px] text-white/45">{isEnglish ? "Business Name" : "상호"}</dt>
                  <dd className="mt-1.5 text-xs font-medium text-white/85">{isEnglish ? "Kyunghee Bareun Korean Medicine Clinic" : "경희바른한의원"}</dd>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <dt className="text-[10px] text-white/45">{isEnglish ? "Director" : "대표"}</dt>
                  <dd className="mt-1.5 text-xs font-medium text-white/85">{isEnglish ? "Hwanseok Jeon" : "전환석"}</dd>
                </div>
                <div className="min-[400px]:col-span-2 border-t border-white/10 pt-3">
                  <dt className="text-[10px] text-white/45">{isEnglish ? "Address" : "주소"}</dt>
                  <dd className="mt-1.5 text-xs leading-5 font-medium text-white/85">{isEnglish ? "2F, 3 Gyeongin-ro 47da-gil, Guro-gu, Seoul, South Korea" : "서울특별시 구로구 경인로47다길 3 (고척동, 2층)"}</dd>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <dt className="text-[10px] text-white/45">{isEnglish ? "Phone" : "전화"}</dt>
                  <dd className="mt-1.5 text-xs font-medium"><a className="text-white/85 no-underline" href="tel:0220660312">02-2066-0312</a></dd>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <dt className="text-[10px] text-white/45">{isEnglish ? "Email" : "메일"}</dt>
                  <dd className="mt-1.5 text-xs font-medium"><a className="text-white/85 no-underline" href="mailto:verybareun@naver.com">verybareun@naver.com</a></dd>
                </div>
                <div className="min-[400px]:col-span-2 border-t border-white/10 pt-3">
                  <dt className="text-[10px] text-white/45">{isEnglish ? "Business Registration No." : "사업자번호"}</dt>
                  <dd className="mt-1.5 text-xs font-medium tabular-nums text-white/85">893-97-00848</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="mt-9 border-t border-white/10 pt-4 text-[9px] tracking-[0.08em] text-white/40">
            <span>KYUNGHEE BAREUN CLINIC · GOCHEOK-DONG, SEOUL</span>
          </div>
        </div>
      </footer>
      <nav className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 min-[1280px]:flex" aria-label={isEnglish ? "Quick links" : "빠른 링크"}>
        <a className="group flex h-12 w-12 items-center overflow-hidden rounded-full border border-[#eee8df] bg-white/95 text-[#382e26] shadow-[0_6px_24px_#0000001a] transition-[width,transform] duration-300 hover:w-[150px] hover:-translate-y-0.5 focus-visible:w-[150px]" href={blogUrl} aria-label={isEnglish ? "Naver Blog" : "네이버 블로그"} title={isEnglish ? "Naver Blog" : "네이버 블로그"} {...external}>
          <BookOpen className="ml-[14px] size-5 shrink-0" aria-hidden="true" />
          <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[90px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[90px] group-focus-visible:opacity-100">{isEnglish ? "Naver Blog" : "네이버 블로그"}</span>
        </a>
        <a className="group flex h-12 w-12 items-center overflow-hidden rounded-full border border-[#eee8df] bg-white/95 text-[#382e26] shadow-[0_6px_24px_#0000001a] transition-[width,transform] duration-300 hover:w-[150px] hover:-translate-y-0.5 focus-visible:w-[150px]" href={instagramUrl} aria-label="Instagram" title="Instagram" {...external}>
          <Camera className="ml-[14px] size-5 shrink-0" aria-hidden="true" />
          <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[90px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[90px] group-focus-visible:opacity-100">Instagram</span>
        </a>
        <a className="group flex h-12 w-12 items-center overflow-hidden rounded-full border border-[#c49a52] bg-[#c49a52] text-[#382e26] shadow-[0_6px_24px_#0000001a] transition-[width,transform] duration-300 hover:w-[150px] hover:-translate-y-0.5 focus-visible:w-[150px]" href={bookingUrl} aria-label={isEnglish ? "Book on Naver" : "네이버 예약하기"} title={isEnglish ? "Book on Naver" : "네이버 예약하기"} {...external}>
          <CalendarDays className="ml-[14px] size-5 shrink-0" aria-hidden="true" />
          <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[90px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[90px] group-focus-visible:opacity-100">{isEnglish ? "Book a Visit" : "네이버 예약"}</span>
        </a>
      </nav>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-[#e5e1d8] bg-white/95 px-1 py-2 text-[#382e26] shadow-[0_-8px_24px_#0000001a] backdrop-blur min-[1280px]:hidden" aria-label={isEnglish ? "Quick links" : "빠른 링크"}>
        <a className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 whitespace-nowrap text-[9px] font-bold text-[#382e26] no-underline min-[400px]:text-[10px]" href={blogUrl} aria-label={isEnglish ? "Naver Blog" : "네이버 블로그"} {...external}>
          <BookOpen size={19} aria-hidden="true" /><span>{isEnglish ? "Naver Blog" : "네이버 블로그"}</span>
        </a>
        <a className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 whitespace-nowrap text-[9px] font-bold text-[#382e26] no-underline min-[400px]:text-[10px]" href={instagramUrl} aria-label="Instagram" {...external}>
          <Camera size={19} aria-hidden="true" /><span>Instagram</span>
        </a>
        <a className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 whitespace-nowrap text-[9px] font-bold text-[#382e26] no-underline min-[400px]:text-[10px]" href="tel:0220660312">
          <Phone size={19} aria-hidden="true" /><span>{isEnglish ? "Call" : "전화 문의"}</span>
        </a>
        <a className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 whitespace-nowrap text-[9px] font-bold text-[#96703b] no-underline min-[400px]:text-[10px]" href={bookingUrl} aria-label={isEnglish ? "Book on Naver" : "네이버 예약"} {...external}>
          <CalendarDays size={19} aria-hidden="true" /><span>{isEnglish ? "Book" : "네이버 예약"}</span>
        </a>
      </nav>
    </>
  );
}
