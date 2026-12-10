import type { Metadata } from "next";
import type { RowDataPacket } from "mysql2";
import Link from "next/link";
import { db } from "@/lib/db";
import { getProfileLinks, profileLinkDefaults } from "@/lib/mokdong-profile-links";

export const metadata: Metadata = {
  title: { absolute: "스트롱복싱 목동점 | 시설 사진·운동 안내·예약" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong" },
};

export const dynamic = "force-dynamic";

interface LatestPost extends RowDataPacket {
  title: string;
  slug: string;
}

export default async function MokdongLinksPage() {
  const [latest] = await db.query<LatestPost[]>(
    "SELECT title, slug FROM homepage_posts WHERE branch_name = ? AND slug <> '' ORDER BY created_at DESC, id DESC LIMIT 1",
    ["목동점"],
  ).then(([posts]) => posts).catch(() => []);

  const links = await getProfileLinks().catch(() => profileLinkDefaults);

  return (
    <div id="mokdong-profile" className="mx-auto max-w-[380px]">
      <header className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-black tracking-[0.1em]">STRONG<span className="text-[var(--sb-red)]">BOXING</span></p>
        <span className="text-sm text-zinc-300">목동점</span>
      </header>
      <nav aria-label="목동점 프로필 링크" className="grid gap-2.5">
        {Date.now() < Date.parse("2027-02-27T00:00:00+09:00") && (
          links.winter ? (
            <Link href={links.winter} className="flex min-h-14 items-center justify-between gap-2 rounded-xl border border-blue-300/70 bg-[#17376e] px-3 py-2 text-white focus-visible:outline-2 focus-visible:outline-blue-300">
              <span>
                <strong className="block text-base">📢 2027 겨울방학 오전반 OPEN!</strong>
                <span className="mt-0.5 block text-xs text-blue-100">1.4–2.26 · 평일 오전 10시 / 11시</span>
                <span className="mt-1 block text-sm font-semibold text-white">현재 상담 및 등록 가능</span>
              </span>
              <span className="shrink-0 text-lg"><span aria-hidden="true">›</span><span className="sr-only">자세히 보기</span></span>
            </Link>
          ) : <details className="rounded-xl border border-blue-300/70 bg-[#17376e]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-2 focus-visible:outline-2 focus-visible:outline-blue-300 [&::-webkit-details-marker]:hidden">
              <span>
                <strong className="block text-base text-white">📢 2027 겨울방학 오전반 OPEN!</strong>
                <span className="mt-0.5 block text-xs text-zinc-200">1.4–2.26 · 평일 오전 10시 / 11시</span>
                <span className="mt-1 block text-sm font-semibold text-white">현재 상담 및 등록 가능</span>
              </span>
              <span className="shrink-0 text-lg text-white"><span aria-hidden="true">›</span><span className="sr-only">자세히 보기</span></span>
            </summary>
            <div className="mx-3 space-y-2 border-t border-white/15 py-3 text-sm text-zinc-200">
              <p>학생·성인 모두 등록 가능합니다. 복싱이 처음이신 분도 자세부터 차근차근 지도합니다!</p>
              <p>2027. 1. 4.(월) – 2. 26.(금) · 오전 10시 / 11시 클래스</p>
              <p>주 1–6회 선택 가능 · 일일권으로 체험 가능합니다.</p>
              <p>12–14시 브레이크 타임 · 14시–밤 12시 정상 운영</p>
              <a href="tel:0226435971" className="inline-flex min-h-11 items-center font-semibold text-blue-200 underline underline-offset-4">오전반 전화 문의 · 02-2643-5971</a>
            </div>
          </details>
        )}
        <Link href={links.facilities} className="relative block overflow-hidden rounded-xl bg-[#292a2d] text-white">
          <img src="/images/mokdong/profile/gym.jpg" alt="창가 복싱 링과 샌드백, 러닝머신이 있는 목동점" width={1280} height={960} fetchPriority="high" className="aspect-[1.7] w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/95 to-transparent px-3 pt-10 pb-3">
            <h1 className="text-[1.25rem] font-black tracking-tight">목동점 안은 이렇게 생겼어요</h1>
            <span className="mt-0.5 block text-sm">시설 사진 8장 보기 <span aria-hidden="true">↗</span></span>
          </div>
        </Link>
        <Link href={links.routine} className="flex min-h-[68px] items-center gap-2.5 rounded-xl border border-white/15 bg-[#242529] p-2 hover:border-white/40">
          <img src="/images/mokdong/profile/routine-mitts.jpg" alt="" width={57} height={55} className="h-[55px] w-[57px] shrink-0 rounded-md object-cover" />
          <span className="min-w-0 flex-1">
            <strong className="block leading-snug">처음 오면 뭐부터 해요?</strong>
            <span className="mt-1 block text-xs text-zinc-300">줄넘기부터 미트까지 · 사진과 영상</span>
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        <a href={links.booking} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#03C75A] bg-transparent px-3 font-bold text-white transition-colors hover:bg-[#03C75A]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03C75A]">
          목동점 방문 예약 <span className="text-sm text-[#34dc82]">네이버 <span aria-hidden="true">↗</span></span>
        </a>
        <Link href={links.location} className="flex min-h-12 items-center justify-between gap-3 border-b border-white/15 px-1 py-2 hover:underline">
          운영시간 · 찾아오는 길 <span aria-hidden="true">→</span>
        </Link>
        {(links.latest || latest) && (
          <Link href={links.latest || "/blog/" + latest?.slug} className="flex min-h-12 items-center justify-between gap-3 px-1 py-1 hover:underline">
            <span><span className="mb-1 block text-xs text-zinc-300">목동점 최근 소식</span>{links.latest ? "목동점 소식 자세히 보기" : latest?.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
