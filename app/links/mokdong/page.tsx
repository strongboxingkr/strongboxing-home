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

const card = "flex min-h-14 items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#222327] px-4 py-3 font-bold transition hover:border-[var(--sb-red)]";

export default async function MokdongLinksPage() {
  const [latest] = await db.query<LatestPost[]>(
    "SELECT title, slug FROM homepage_posts WHERE branch_name = ? AND slug <> '' ORDER BY created_at DESC, id DESC LIMIT 1",
    ["목동점"],
  ).then(([posts]) => posts).catch(() => []);

  return (
    <>
      <header className="mb-6 text-center">
        <img src="/images/mokdong/profile/gym.jpg" alt="복싱 링과 샌드백이 있는 목동점 내부" width={1280} height={960} className="aspect-[2.4] w-full rounded-lg object-cover" />
        <h1 className="mt-4 text-3xl font-black tracking-tight">스트롱복싱 목동점</h1>
      </header>
      <nav className="grid gap-2.5" aria-label="목동점 프로필 링크">
        <Link href="/links/mokdong/facilities" className={card}>목동점 시설 사진 <span aria-hidden="true">→</span></Link>
        <Link href="/links/mokdong/routine" className={card}>처음 오면 이렇게 운동해요 <span aria-hidden="true">→</span></Link>
        <a href="https://booking.naver.com/booking/13/bizes/1510638" className={card + " text-[#03C75A]"}>네이버 예약 <span aria-hidden="true">↗</span></a>
        {latest && (
          <Link href={"/blog/" + latest.slug} className={card}>
            <span><span className="block text-sm font-medium text-zinc-400">목동점 최근 소식</span>{latest.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
      <Link href="/mokdong" className="mt-5 inline-block text-sm text-zinc-300 underline underline-offset-4">목동점 홈페이지</Link>
    </>
  );
}
