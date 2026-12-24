import styles from "./branch.module.css";
import WinterPromotion from "@/app/components/WinterPromotion";
import type { getBranchNaverBlog } from "@/lib/naver-branch-blog";
/* eslint-disable @next/next/no-img-element -- Keep original branch and CMS media URLs. */
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import ConsultationForm from "@/app/components/ConsultationForm";
import VisibleClip from "@/app/components/VisibleClip";
import { branchLanding, branchSlugs } from "@/lib/branch-landing";
import { reservationAttribution } from "@/lib/reservation-attribution";
import type { ReactNode } from "react";

type Branch = {
  name: string; fullName: string; area: string; region: string; intro: string; description: string; highlights: string[];
  phone: string; address: string; landmark?: string; hours: string[]; booking: string;
  naverMap: string; directions: string; reviewUrl?: string; googleMap?: string; kakaoMap?: string; kakaoChat: string | null; instagram: string;
};
type Slug = keyof typeof branchLanding;
export type PreviewPost = { id: number; title: string; slug: string; description: string | null; thumbnail: string | null; content: string | null };
export type PreviewReel = { id: number; title: string; aria_label: string | null; video_url: string; poster?: string };
export type PreviewReview = { id: number; reviewer_name: string | null; content: string; image_url: string | null; review_date: string | Date | null };

type Props = {
  branch: Branch;
  slug: Slug;
  query: Record<string, string | string[] | undefined>;
  photos: { src: string; label: string }[];
  coaches: { name: string; role: string; instagram: string }[];
  posts: PreviewPost[];
  naverBlog: Awaited<ReturnType<typeof getBranchNaverBlog>>;
  reels: PreviewReel[];
  reviews: PreviewReview[];
  faq: { question: string; answer: string }[];
  galleryImages: { src: string; alt: string; focusBottom?: boolean }[];
  getThumb: (post: PreviewPost) => string | null;
};

const button = "inline-flex min-h-11 items-center justify-center rounded-lg px-2.5 py-2 text-center text-sm font-bold break-keep transition-colors active:brightness-90";
const primary = button + " bg-[#D01E2E] text-white hover:bg-[#B71C2B]";
const secondary = button + " border border-white/20 bg-[#222224] text-white hover:bg-[#303034]";
function sentenceLines(text: string) {
  return text.split(/(?<=[.!?])(?=\s)/u).map((sentence, index) => (
    <span key={index} className={styles.sentence}>{sentence}</span>
  ));
}

const card = styles.panel;
const body = "break-keep text-sm leading-6 text-zinc-300";
const coachDescriptions: Record<string, string> = {
  nan_yong_: "오랜 복싱 지도 경력과 생활체육 지도자 자격을 갖췄습니다. 학생과 성인 입문자에게 각자의 진도에 맞춰 기본기를 지도합니다.",
  "chan.__2": "미트 트레이닝을 통해 체력과 운동 루틴을 기르는 데 도움을 줍니다.",
  robuste_hyeok: "회원의 체력에 맞춰 강도를 조절하며 복싱 스텝부터 지도합니다.",
  jdj_00_: "복싱이 처음인 회원에게 미트 운동과 유산소 루틴을 안내합니다.",
  dkswkd3: "선수 경력과 복싱 지도 경험이 있으며 지도자 자격증을 보유하고 있습니다. 처음 배우는 회원에게도 기본 자세부터 직접 지도합니다.",
  strongboxing_andy: "기본 자세를 살피고 회원의 진도에 맞춰 단계별로 지도합니다.",
  ws_nakmuay: "선수 경험을 바탕으로 초보자의 타격 균형과 체력에 맞춰 미트 운동을 지도합니다.",
};
const timeline = [
  ["0~10분", "스트레칭과 준비 운동"],
  ["10~25분", "기본 자세와 스텝"],
  ["25~40분", "미트 트레이닝"],
  ["40~50분", "샌드백과 마무리"],
];

function Section({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <section className={card}><h2 className="mb-4 break-keep text-balance text-xl font-black">{title}</h2>{children}</section>;
}

export default function BranchPreview({ branch, slug, query, photos, coaches, posts, naverBlog, reels, reviews, faq, galleryImages, getThumb }: Props) {
  const copy = branchLanding[slug];
  const attribution = reservationAttribution({ ...query, branch: slug });
  const campaign = new URLSearchParams(attribution);
  campaign.delete("branch");
  const menuSuffix = campaign.size ? "?" + campaign : "";
  const oneDay = query.reserve === "trial";
  const phone = "tel:" + branch.phone;
  const bookingLink = (kind: "trial" | "consultation") =>
    "/" + slug + "?" + new URLSearchParams({ ...attribution, reserve: kind }) + "#contact";
  const representative = slug === "sinjeong"
    ? {
        src: "/uploads/blog/sinjeong/news/sinjeong-2027-winter-kids-boxing/group-class.jpg",
        label: "스트롱복싱 신정점에서 함께 기초 체력 운동을 하는 학생들",
      }
    : photos[0];

  return (
    <main className={styles.page + " min-h-screen pb-24 text-white md:pb-8"}>
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#101012]">
        <nav aria-label="지점 메뉴" className="mx-auto flex min-h-14 max-w-6xl items-center justify-between gap-1 px-3 sm:px-4 md:min-h-[60px] md:px-6">
          <Link href="/" className="inline-flex shrink-0 items-center gap-1 text-sm sm:gap-2 sm:text-base font-black tracking-tight">
            <img src="/icon.png" width={26} height={26} alt="" className="size-[26px] object-contain" />
            <span>스트롱복싱</span>
          </Link>
          <div className="flex shrink-0 items-center gap-2 sm:gap-7">
            <details className="group relative">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-zinc-300 transition hover:text-white [&::-webkit-details-marker]:hidden">
                지점 안내 <ChevronDown size={14} aria-hidden="true" className="group-open:rotate-180" />
              </summary>
              <ul className="absolute right-0 top-full mt-1 min-w-32 rounded-md border border-white/15 bg-[#19191c] p-1 shadow-xl">
                {branchSlugs.map((item) => <li key={item}><Link href={"/" + item + menuSuffix} aria-current={item === slug ? "page" : undefined} className="block rounded px-3 py-2 text-sm hover:bg-white/10">{branchLanding[item].title.split(" 복싱장")[0]}점</Link></li>)}
              </ul>
            </details>
            <a data-booking-header href="#contact" className={primary + " whitespace-nowrap sm:px-5"}>예약하기</a>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-5 md:space-y-6 md:px-6 md:pt-4">
        <section className={styles.hero + " grid items-center md:grid-cols-[1.1fr_0.9fr]"}>
          <div className="md:row-start-1 md:col-start-1">

            <h1 className="mt-2 break-keep max-w-[24ch] text-[clamp(1.7rem,3.5vw,2.75rem)] font-black leading-[1.18] tracking-tight"><span className="mb-2 block text-sm font-bold text-[#FF868F]">{branch.area} 복싱장 · {branch.region}</span>스트롱복싱 {branch.name}</h1>
            <p className="mt-2 max-w-prose break-keep text-[15px] leading-relaxed text-zinc-100 sm:text-base">{sentenceLines(copy.intro)}</p>
            {(slug === "mokdong" || slug === "sinjeong") && (
              <div className="mt-4 empty:hidden">
                <WinterPromotion branch={slug} />
              </div>
            )}
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 rounded-lg border border-white/10 bg-[#161618] px-3 py-3 text-sm leading-5 sm:px-4">
              <dt className="font-semibold text-zinc-400">운영시간</dt>
              <dd className="break-keep font-semibold text-white">
                {branch.hours.map((hours) => {
                  const [schedule, pause] = hours.split(" (");
                  return <span key={hours} className="block tabular-nums">
                    {schedule.replace("–24:00", "–밤 12시")}
                    {pause && <span className="block text-zinc-300">({pause}</span>}
                  </span>;
                })}
              </dd>
              <dt className="font-semibold text-zinc-400">방문·입문</dt>
              <dd className="break-keep text-zinc-100">운영시간 내 자유 방문 · 처음이면 기본 자세와 스텝부터</dd>
              <dt className="font-semibold text-zinc-400">원데이 체험</dt>
              <dd className="break-keep text-zinc-100"><strong className="text-white">30,000원</strong> 현장 결제<span className="block text-zinc-300">당일 등록 시 전액 차감</span></dd>
            </dl>
            <div className="mt-3 grid grid-cols-2 gap-2" data-branch-actions>
              <Link href={bookingLink("trial")} className={primary} prefetch={false}>원데이 체험 예약</Link>
              <Link href={bookingLink("consultation")} className={secondary} prefetch={false}>방문 상담 예약</Link>
            </div>
            <p className="mt-2 break-keep text-sm text-zinc-300">{copy.landmark} · <a href={phone} className="underline underline-offset-2">주차 문의</a></p>
          </div>
          {representative && <img src={representative.src} alt={representative.label} fetchPriority="high" className={`order-first md:col-start-2 md:row-start-1 aspect-[2/1] w-full rounded-lg object-cover md:aspect-[4/3] ${slug === "sinjeong" ? "object-[center_65%]" : slug === "cheolsan" ? "object-[center_25%]" : ""}`} />}
        </section>

        {slug === "mokdong" && (
          <nav aria-label="목동점 시설과 운동 안내" className="grid max-w-4xl grid-cols-1 gap-2 min-[480px]:grid-cols-2 sm:gap-3">
            {[
              { href: "/mokdong/facilities", image: "gym.jpg", title: "시설 둘러보기" },
              { href: "/mokdong/routine", image: "routine-mitts.jpg", title: "첫 방문 운동 안내" },
            ].map(({ href, image, title }) => (
              <Link key={href} href={href} className="group flex min-h-14 min-w-0 items-center gap-2.5 rounded-xl border border-white/15 bg-[#1a1a1c] px-2 py-1.5 transition-colors hover:border-[#D01E2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D01E2E]">
                <img src={"/images/mokdong/profile/" + image} alt="" width={48} height={40} loading="lazy" className="h-9 w-10 shrink-0 rounded-md object-cover sm:h-10 sm:w-12" />
                <span className="flex min-w-0 flex-1 items-center justify-between gap-1.5 pr-1 text-sm font-bold text-white sm:pr-2 sm:text-base">
                  <span className="break-keep">{title}</span>
                  <span aria-hidden="true" className="shrink-0 text-[#ff828c]">→</span>
                </span>
              </Link>
            ))}
          </nav>
        )}

        <Section title={branch.name + " 오시는 길과 운영시간"}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className={body}>
              <p className="font-bold text-white">{branch.address}</p>
              <p className="mt-1">{sentenceLines(branch.directions)}</p>
              <p className="mt-1">출구별 도보 경로는 지도에서, 주차 가능 여부는 <a href={phone} className="underline">지점에 문의</a>해 주세요.</p>
              <ul className="mt-3 list-inside list-disc">{branch.hours.map((hours) => <li key={hours}>{hours}</li>)}</ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <a className={secondary} href={branch.naverMap} target="_blank" rel="noreferrer">네이버 지도</a>
                {branch.kakaoMap && <a className={secondary} href={branch.kakaoMap} target="_blank" rel="noreferrer">카카오맵</a>}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {galleryImages.map(({ src, alt, focusBottom }) => (
                <img key={src} src={src} alt={alt} loading="lazy" decoding="async"
                  className={(slug === "cheolsan" ? "aspect-[4/5]" : "aspect-[4/3]") + " w-full rounded object-cover only:col-span-2" + (focusBottom ? " object-bottom" : "")} />
              ))}
            </div>
          </div>
        </Section>

        <Section title="추천 방문 시간">
          <table className="w-full border-collapse text-left text-sm">
            <thead><tr className="border-b border-white/15"><th scope="col" className="p-2">운동하기 좋은 때</th><th scope="col" className="p-2">추천 시간</th></tr></thead>
            <tbody>
              <tr className="border-b border-white/10"><th scope="row" className="p-2 font-medium">기초 코칭을 받고 싶을 때</th><td className="p-2">{copy.daytime}</td></tr>
              <tr><th scope="row" className="p-2 font-medium">퇴근 후 활기찬 분위기</th><td className="p-2">평일 오후 7~10시</td></tr>
            </tbody>
          </table>
          <p className={"mt-3 " + body}>운영시간을 기준으로 추천하는 시간입니다. 당일 혼잡도나 코칭 가능 시간은 지점에 확인해 주세요.</p>
        </Section>

        <Section title={branch.name + " 지도진"}>
          <p className={body}>{sentenceLines(copy.coaching)}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {coaches.map(({ name, role, instagram }) => <li key={instagram} className="rounded bg-white/5 p-3"><a className="font-bold underline-offset-4 hover:underline" href={"https://www.instagram.com/" + instagram + "/"} target="_blank" rel="noreferrer">{name} {role}</a>{coachDescriptions[instagram] && <p className={"mt-1 " + body}>{sentenceLines(coachDescriptions[instagram])}</p>}</li>)}
            {coaches.length === 0 && <li><a className={secondary} href={branch.instagram} target="_blank" rel="noreferrer">{branch.name} 인스타그램</a></li>}
          </ul>
          <p className="mt-3 text-xs text-zinc-300">스트롱복싱 체육관 가입 단체 · KBF · KBM · KBC · KBA · KABA</p>
          <Link href="/#coaches" className="mt-3 inline-block text-xs text-zinc-300 underline">스트롱복싱 지도진 보기</Link>
        </Section>

        <Section title={branch.name + " 운동 영상과 회원 후기"}>
          <ul className="flex snap-x gap-3 overflow-x-auto pb-2">
            {reels.map((reel) => <li key={reel.id} className="w-40 shrink-0 snap-start sm:w-52">
              <VisibleClip src={reel.video_url} poster={reel.poster} fallbackSrc={"/videos/" + slug + "/001.mp4"} className="aspect-[4/5] w-full rounded bg-black object-cover" aria-label={reel.aria_label || reel.title} />
              <p className="mt-2 text-xs text-zinc-300">{reel.title}</p>
            </li>)}
          </ul>
          {reviews.length > 0 && <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {reviews.slice(0, 3).map((review) => <li key={review.id} className="rounded bg-white/5 p-3"><blockquote className={"line-clamp-4 " + body}>{review.content}</blockquote><p className="mt-2 text-xs text-zinc-400">{review.reviewer_name || "네이버 회원"}</p></li>)}
          </ul>}
          <a className={secondary + " mt-3"} href={branch.reviewUrl || branch.naverMap} target="_blank" rel="noreferrer">네이버 플레이스 후기</a>
          {posts.length > 0 && <details className="mt-4"><summary className="cursor-pointer font-semibold text-[var(--sb-red)]">{branch.name} 활동기록과 블로그</summary><ul className="mt-3 space-y-3">
            {posts.map((post) => { const thumbnail = getThumb(post); return <li key={post.id}><Link href={"/blog/" + post.slug} className="flex items-center gap-3 text-sm hover:underline">{thumbnail && <img src={thumbnail} alt="" loading="lazy" className="size-12 rounded object-cover" />}{post.title}</Link></li>; })}
          </ul></details>}
        </Section>

        {naverBlog && <Section title={<span className="text-[#03C75A]">{branch.name} 네이버 블로그</span>}>
          {naverBlog.posts.length > 0 && <ul className="divide-y divide-white/10">
            {naverBlog.posts.map(({ title, url, publishedAt }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-baseline justify-between gap-3 py-3 text-sm hover:underline">
                  <span className="break-keep font-semibold">{title}</span>
                  {publishedAt && <time dateTime={publishedAt} className="shrink-0 text-xs text-zinc-400">
                    {new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", dateStyle: "medium" }).format(new Date(publishedAt))}
                  </time>}
                </a>
              </li>
            ))}
          </ul>}
          <a className={secondary + " mt-3"} href={naverBlog.url} target="_blank" rel="noopener noreferrer"><span className="text-[#03C75A]">네이버 블로그에서 더 보기 ↗</span></a>
        </Section>}

        <Section title="원데이 체험 50분">
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {timeline.map(([time, step]) => <li key={time} className="rounded bg-white/5 p-3 text-sm"><span className="block text-xs font-bold text-[#FF868F]">{time}</span>{step}</li>)}
          </ol>
          <p className={"mt-3 " + body}>{sentenceLines("진행 시간은 운동 경험과 체력에 따라 조정될 수 있습니다. 체험은 30,000원 현장결제이며 당일 등록 시 체험비가 전액 차감됩니다.")}</p>
          <p className={"mt-2 " + body}>체험만 하고 돌아가셔도 괜찮습니다.</p>
          <h3 className="mb-2 mt-5 font-bold">자주 묻는 질문</h3>
          {faq.map(({ question, answer }) => <details key={question} className="border-t border-white/10 py-3"><summary className="cursor-pointer text-sm font-bold">{question}</summary><p className={"mt-2 " + body}>{sentenceLines(answer)}</p></details>)}
        </Section>

        <div id="contact" className="scroll-mt-16 overflow-hidden rounded-lg border border-white/10">
          <ConsultationForm key={oneDay ? "trial" : "consultation"} compactDesktop lockBranch initialOneDay={oneDay} attribution={attribution}
            previewBranch={{ name: branch.name, address: branch.address, phone: branch.phone }} />
          <div className="px-4 pb-4 text-center"><a className="text-sm text-zinc-300 underline" href={branch.booking} target="_blank" rel="noreferrer">네이버로 예약하기</a></div>
        </div>
        <footer className="py-4 text-center text-xs text-zinc-400">스트롱복싱 · {branch.name}</footer>
      </div>

      <nav hidden data-booking-bar aria-label="빠른 문의 및 예약" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-white/15 bg-[#101012] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
        <a href={phone} className={secondary}>전화 문의</a>
        <a href="#contact" className={primary}>체험·상담 예약</a>
      </nav>
    </main>
  );
}
