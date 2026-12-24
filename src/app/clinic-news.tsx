import Image from "next/image";
import { ArrowUpRight, BookOpen, Camera } from "lucide-react";

const external = { target: "_blank", rel: "noopener noreferrer" };

const blogPosts = [
  {
    date: "2026.07.21",
    title: "환절기 비염, 계절이 바뀔 때마다 심해지는 이유",
    summary: "환절기에 비염 증상이 심해지는 원인과 생활 속 관리 방법을 살펴봅니다.",
    image: "/images/news/blog-1.png",
    imageAlt: "환절기 비염 관련 건강 정보 이미지",
    url: "https://blog.naver.com/verybareun/224353254006",
  },
  {
    date: "2026.07.20",
    title: "여름철 냉방병 증상과 에어컨 사용 예방법",
    summary: "냉방 환경에서 나타날 수 있는 불편함과 일상에서 실천할 수 있는 관리법을 소개합니다.",
    image: "/images/news/blog-2.png",
    imageAlt: "냉방병과 감기 증상을 비교한 건강 정보 이미지",
    url: "https://blog.naver.com/verybareun/224351961599",
  },
  {
    date: "2026.07.15",
    title: "밤에 발 저림, 잠들기 전 더 심해지는 이유",
    summary: "밤에 반복되는 발 저림의 여러 원인과 살펴봐야 할 점을 정리했습니다.",
    image: "/images/news/blog-3.png",
    imageAlt: "발 저림의 원인과 증상을 설명하는 건강 정보 이미지",
    url: "https://blog.naver.com/verybareun/224347445469",
  },
];

const instagramPosts = [
  {
    date: "2026.01.12",
    title: "경희바른한의원의 진료 철학",
    summary: "증상뿐 아니라 생활과 회복 과정까지 살피는 진료에 대한 이야기를 전합니다.",
    image: "/images/news/instagram-1.jpg",
    imageAlt: "전환석 대표원장 인스타그램 게시물 사진",
    url: "https://www.instagram.com/p/DTaT3zJkj6U/",
  },
  {
    date: "2026.05.07",
    title: "진료 공간과 진단 환경 소개",
    summary: "초음파 진단실과 추나 치료실 등 편안한 진료를 위한 공간을 소개합니다.",
    image: "/images/news/instagram-2.jpg",
    imageAlt: "한의원 초음파 진단 장비 인스타그램 게시물 사진",
    url: "https://www.instagram.com/p/DYCB4MMlNkD/",
  },
  {
    date: "2026.01.27",
    title: "추나의학 아카데미 심화과정 수료",
    summary: "안전하고 근거 있는 진료를 위해 이어가는 교육과 학습을 소개합니다.",
    image: "/images/news/instagram-3.jpg",
    imageAlt: "추나의학 아카데미 수료증 인스타그램 게시물 사진",
    url: "https://www.instagram.com/p/DUA6YZJiXcA/",
  },
];

export default function ClinicNews() {
  return (
    <section id="news" className="scroll-mt-[72px] min-[701px]:scroll-mt-[88px] bg-[#f7f6f0] py-[76px] min-[701px]:py-[112px]">
      <div className="mx-auto w-[calc(100%-36px)] max-w-[520px] min-[701px]:w-[calc(100%-48px)] min-[701px]:max-w-[1120px]">
        <div className="mb-10 flex flex-col gap-5 min-[701px]:mb-14 min-[701px]:flex-row min-[701px]:items-end min-[701px]:justify-between">
          <div className="max-w-2xl">
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#9b7133]">CLINIC JOURNAL <span className="mx-1 text-[#c89b52]">/</span> NEWS</div>
            <h2 className="mt-3 text-[clamp(32px,4vw,46px)] leading-[1.2] font-medium tracking-[-0.065em]">경희바른한의원 소식</h2>
            <p className="mt-3 text-sm leading-6 text-[#65756b]">건강 정보와 한의원의 새로운 소식을 전해드립니다.</p>
          </div>
          <span className="text-[10px] font-bold tracking-[0.14em] text-[#8b7757]">FROM OUR BLOG & INSTAGRAM</span>
        </div>

        <section aria-labelledby="blog-news-heading">
          <div className="mb-5 flex items-center justify-between border-b border-[#d9d4c9] pb-3">
            <div className="flex items-center gap-2.5">
              <BookOpen size={18} className="text-[#9b7133]" aria-hidden="true" />
              <h3 id="blog-news-heading" className="text-lg font-semibold tracking-[-0.04em]">네이버 블로그</h3>
              <span className="text-[10px] font-medium tracking-[0.08em] text-[#9b7133]">LATEST ARTICLES</span>
            </div>
            <a className="inline-flex items-center gap-1 text-xs font-semibold text-[#53645a] no-underline hover:text-[#9b7133]" href="https://blog.naver.com/verybareun" {...external}>
              블로그 더 보기 <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-3 min-[701px]:grid-cols-3 min-[701px]:gap-4">
            {blogPosts.map((post, index) => (
              <a
                key={post.url}
                className="group flex min-h-[360px] flex-col overflow-hidden border border-[#ded9cf] border-t-2 border-t-[#c89b52] bg-white text-[#172f28] no-underline transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#c89b52] hover:shadow-[0_16px_38px_#172f2817]"
                href={post.url}
                {...external}
              >
                <div className="relative aspect-[1.65/1] overflow-hidden bg-[#e8ede6]">
                  <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111312]/50 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-3 left-4 text-[9px] font-bold tracking-[0.14em] text-white">CLINIC JOURNAL <span className="ml-1 text-[#e4c078]">0{index + 1}</span></span>
                </div>
                <div className="flex flex-1 flex-col p-5 min-[701px]:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.13em] text-[#9b7133]">BLOG ARTICLE</span>
                    <time className="text-[10px] tabular-nums text-[#8b8b7f]" dateTime={post.date.replaceAll(".", "-")}>{post.date}</time>
                  </div>
                  <h4 className="mt-4 text-base leading-7 font-semibold tracking-[-0.04em]">{post.title}</h4>
                  <p className="mt-2 text-xs leading-6 text-[#65756b]">{post.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-[10px] font-bold tracking-[0.08em] text-[#9b7133]">
                    READ ARTICLE <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-12 min-[701px]:mt-16" aria-labelledby="instagram-news-heading">
          <div className="mb-5 flex items-center justify-between border-b border-[#d9d4c9] pb-3">
            <div className="flex items-center gap-2.5">
              <Camera size={18} className="text-[#9b7133]" aria-hidden="true" />
              <h3 id="instagram-news-heading" className="text-lg font-semibold tracking-[-0.04em]">인스타그램</h3>
              <span className="text-[10px] font-medium tracking-[0.08em] text-[#9b7133]">RECENT POSTS</span>
            </div>
            <a className="inline-flex items-center gap-1 text-xs font-semibold text-[#53645a] no-underline hover:text-[#9b7133]" href="https://www.instagram.com/kyungheebareun_gocheok/" {...external}>
              인스타그램 더 보기 <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="grid gap-3 min-[701px]:grid-cols-3 min-[701px]:gap-4">
            {instagramPosts.map((post) => (
              <a
                key={post.url}
                className="group flex min-h-[360px] flex-col overflow-hidden border border-[#28473d] bg-[#10251f] text-white no-underline transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_#172f2828]"
                href={post.url}
                {...external}
              >
                <div className="relative aspect-[1.3/1] overflow-hidden bg-[#172f28]">
                  <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1713]/55 to-transparent" aria-hidden="true" />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 text-[9px] font-bold tracking-[0.1em] text-white">
                    <Camera size={13} aria-hidden="true" /> INSTAGRAM
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 min-[701px]:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold tracking-[0.14em] text-[#d9b56f]">@KYUNGHEEBAREUN</span>
                    <time className="text-[10px] tabular-nums text-white/45" dateTime={post.date.replaceAll(".", "-")}>{post.date}</time>
                  </div>
                  <h4 className="mt-4 text-base leading-7 font-semibold tracking-[-0.04em]">{post.title}</h4>
                  <p className="mt-2 text-xs leading-6 text-white/65">{post.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-1 border-t border-white/15 pt-4 text-[10px] font-bold tracking-[0.08em] text-[#d9b56f]">
                    VIEW POST <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
