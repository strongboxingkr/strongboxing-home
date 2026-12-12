import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "스트롱복싱 | 지점 안내" },
  description: "스트롱복싱 각 지점 및 첫 방문 안내. 목동·신정·개봉·철산·영등포점.",
  alternates: { canonical: "https://strongboxing.kr/links" },
  openGraph: {
    title: "스트롱복싱 | 지점 안내",
    description: "스트롱복싱 각 지점 및 첫 방문 안내.",
    images: [{ url: "/og.png" }],
  },
};

const links = [
  {
    type: "guide",
    label: "스트롱복싱 처음 오세요?",
    sub: "첫날 운동 순서와 초보자 코칭",
    href: "/links/first-visit",
    image: null,
  },
  {
    type: "branch",
    label: "개봉점",
    sub: "지점 상세 보기",
    href: "/gaebong",
    image: "/images/branches/gaebong.jpg",
  },
  {
    type: "branch",
    label: "신정점",
    sub: "지점 상세 보기",
    href: "/sinjeong",
    image: "/images/branches/sinjeong.jpg",
  },
  {
    type: "branch",
    label: "목동점",
    sub: "지점 상세 보기",
    href: "/mokdong",
    image: "/images/branches/mokdong.png",
  },
  {
    type: "branch",
    label: "철산점",
    sub: "지점 상세 보기",
    href: "/cheolsan",
    image: "/images/branches/cheolsan.jpg",
  },
  {
    type: "branch",
    label: "영등포점",
    sub: "지점 상세 보기",
    href: "/yeongdeungpo",
    image: "/images/branches/yeongdeungpo.jpg",
  },
  {
    type: "site",
    label: "공식 홈페이지",
    sub: "strongboxing.kr",
    href: "/",
    image: null,
  },
];

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-[#16171A] px-4 pt-5 pb-8 text-white sm:py-12">
      <div className="mx-auto max-w-md">

        {/* 프로필 영역 */}
        <div className="mb-4 flex flex-col sm:mb-10 items-center text-center">
          <img
            src="/icon.png"
            alt="스트롱복싱"
            className="mb-2 size-12 rounded-full border border-white/10 bg-[#202126] object-contain p-2 sm:mb-4 sm:size-20 sm:p-3"
          />
          <h1 className="text-xl font-black tracking-tight">
            STRONG<span className="text-[var(--sb-red)]">BOXING</span>
          </h1>
          <p className="mt-1 text-sm text-zinc-400">처음이어도 괜찮습니다</p>
          <p className="mt-1 text-sm text-zinc-400">선수 출신 지도진 · 서울·경기 5개 지점</p>
          <p className="mt-2 text-xs text-zinc-400">목동 · 신정 · 개봉 · 철산 · 영등포</p>
        </div>

        {/* 링크 목록 */}
        <div className="flex flex-col gap-1.5 sm:gap-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex min-h-12 items-center gap-3 overflow-hidden border border-white/10 bg-[#202126] px-3 py-1.5 transition sm:gap-4 sm:px-5 sm:py-4 hover:border-[var(--sb-red)] hover:bg-[#2a2a2e]"
            >
              {/* 썸네일 or 아이콘 */}
              <div className="relative size-8 shrink-0 sm:size-11 overflow-hidden rounded-full">
                {link.image ? (
                  <img
                    src={link.image}
                    alt={link.label}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[var(--sb-red)]/10">
                    <span aria-hidden="true" className="text-lg text-[var(--sb-red)]">
                      {link.type === "guide" ? "🥊" : "🔗"}
                    </span>
                  </div>
                )}
              </div>

              {/* 텍스트 */}
              <div className="min-w-0 flex-1">
                <p className="font-black tracking-tight">{link.label}</p>
                <p className="text-xs text-zinc-400">{link.sub}</p>
              </div>

              {/* 화살표 */}
              <span className="shrink-0 text-zinc-600 transition group-hover:translate-x-0.5 group-hover:text-white">
                →
              </span>
            </a>
          ))}
        </div>

        <p className="mt-5 text-center sm:mt-10 text-xs text-zinc-700">
          © 2025 STRONG BOXING
        </p>
      </div>
    </main>
  );
}
