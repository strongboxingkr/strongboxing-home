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

const detailCard = "flex min-h-24 items-end justify-between gap-2 rounded-xl border border-black/10 bg-white p-3 font-bold transition hover:border-black/40 sm:p-4";

export default async function MokdongLinksPage() {
  const [latest] = await db.query<LatestPost[]>(
    "SELECT title, slug FROM homepage_posts WHERE branch_name = ? AND slug <> '' ORDER BY created_at DESC, id DESC LIMIT 1",
    ["목동점"],
  ).then(([posts]) => posts).catch(() => []);

  return (
    <div id="mokdong-profile">
      <header className="mb-5">
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">스트롱복싱 목동점</h1>
      </header>
      <nav className="grid grid-cols-2 gap-3" aria-label="목동점 프로필 링크">
        <Link href="/links/mokdong/facilities" className="group relative col-span-2 block overflow-hidden rounded-xl bg-[#dedbd5]">
          <img src="/images/mokdong/profile/gym.jpg" alt="복싱 링과 샌드백이 있는 목동점 내부" width={1280} height={960} fetchPriority="high" className="aspect-[5/3] w-full object-cover transition group-hover:scale-[1.02] motion-reduce:transition-none" />
          <span className="absolute right-3 bottom-3 flex min-h-11 items-center gap-2 rounded-full bg-[#f4f2ed] px-4 text-sm font-bold">목동점 시설 사진 <span aria-hidden="true">→</span></span>
        </Link>
        <a href="https://booking.naver.com/booking/13/bizes/1510638" className="col-span-2 flex min-h-14 items-center justify-between gap-3 rounded-xl bg-[#171716] px-4 py-3 font-bold text-white transition hover:bg-[#30302e]">네이버 예약 <span aria-hidden="true">↗</span></a>
        <Link href="/links/mokdong/routine" className={detailCard}>처음 오면 이렇게 운동해요 <span aria-hidden="true">→</span></Link>
        <Link href="/mokdong" className={detailCard}>목동점 홈페이지 <span aria-hidden="true">→</span></Link>
        {latest && (
          <Link href={"/blog/" + latest.slug} className="col-span-2 mt-1 flex min-h-12 items-center justify-between gap-3 border-t border-black/15 px-1 py-3 hover:underline">
            <span className="font-semibold"><span className="mb-1 block text-sm font-medium text-neutral-600">목동점 최근 소식</span>{latest.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </nav>
    </div>
  );
}
