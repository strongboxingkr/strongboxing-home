import type { Metadata } from "next";
import type { RowDataPacket } from "mysql2";
import Link from "next/link";
import { db } from "@/lib/db";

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

  return (
    <div id="mokdong-profile" className="mx-auto max-w-[380px]">
      <header className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-black tracking-[0.1em]">STRONG<span className="text-[var(--sb-red)]">BOXING</span></p>
        <span className="text-sm text-zinc-300">목동점</span>
      </header>
      <nav aria-label="목동점 프로필 링크" className="grid gap-2.5">
        <Link href="/links/mokdong/facilities" className="relative block overflow-hidden rounded-xl bg-[#292a2d] text-white">
          <img src="/images/mokdong/profile/gym.jpg" alt="창가 복싱 링과 샌드백, 러닝머신이 있는 목동점" width={1280} height={960} fetchPriority="high" className="aspect-[1.7] w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/95 to-transparent px-3 pt-10 pb-3">
            <h1 className="text-[1.25rem] font-black tracking-tight">목동점 안은 이렇게 생겼어요</h1>
            <span className="mt-0.5 block text-sm">시설 사진 8장 보기 <span aria-hidden="true">↗</span></span>
          </div>
        </Link>
        <Link href="/links/mokdong/routine" className="flex min-h-[68px] items-center gap-2.5 rounded-xl border border-white/15 bg-[#242529] p-2 hover:border-white/40">
          <img src="/images/mokdong/profile/routine-mitts.jpg" alt="" width={57} height={55} className="h-[55px] w-[57px] shrink-0 rounded-md object-cover" />
          <span className="min-w-0 flex-1">
            <strong className="block leading-snug">처음 오면 뭐부터 해요?</strong>
            <span className="mt-1 block text-xs text-zinc-300">줄넘기부터 미트까지 · 사진과 영상</span>
          </span>
          <span aria-hidden="true">→</span>
        </Link>
        <a href="https://booking.naver.com/booking/13/bizes/1510638" className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#03C75A] bg-transparent px-3 font-bold text-white transition-colors hover:bg-[#03C75A]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#03C75A]">
          목동점 방문 예약 <span className="text-sm text-[#34dc82]">네이버 <span aria-hidden="true">↗</span></span>
        </a>
        <Link href="/mokdong" className="flex min-h-12 items-center justify-between gap-3 border-b border-white/15 px-1 py-2 hover:underline">
          운영시간 · 찾아오는 길 <span aria-hidden="true">→</span>
        </Link>
        {latest && (
          <Link href={"/blog/" + latest.slug} className="flex min-h-12 items-center justify-between gap-3 px-1 py-1 hover:underline">
            <span><span className="mb-1 block text-xs text-zinc-300">목동점 최근 소식</span>{latest.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
