import { connection } from "next/server";
import { getGuide } from "@/lib/mokdong-guides";
import Link from "next/link";

const routine = [
  {
    title: "스트레칭으로 몸 풀기",
    description: "체육관에 도착하면 먼저 가볍게 스트레칭해요. 어깨나 허리처럼 평소 불편한 곳이 있다면, 운동을 시작하기 전에 코치에게 편하게 말씀해 주세요.",
  },
  {
    title: "줄넘기로 워밍업",
    description: "몸이 풀리면 줄넘기로 가볍게 땀을 내요. 처음엔 줄에 자주 걸려도 괜찮아요. 숨이 차면 잠깐 쉬고, 편한 속도로 다시 시작하면 돼요. 줄넘기가 부담스러우면 러닝머신에서 가볍게 걸으며 몸을 풀어도 돼요.",
    photo: "routine-rope.jpg",
    alt: "목동점에서 줄넘기하는 회원들",
    framing: "aspect-square object-cover object-[center_66%]",
  },
  {
    title: "코치와 기본 자세 맞춰보기",
    description: "코치가 옆에서 서는 자세와 발을 옮기는 스텝부터 보여드려요. 한 동작씩 따라 하면서, 발이 꼬이거나 균형 잡기 어려운 부분을 같이 맞춰봐요.",
    photo: "routine-basics.jpg",
    alt: "목동점 코치와 회원이 나란히 복싱 기본 자세를 연습하는 모습",
  },
  {
    title: "코치가 잡아주는 미트 쳐보기",
    description: "기본 자세에 익숙해지면 코치가 미트를 잡아드려요. 글러브를 끼고 눈앞의 미트에 배운 동작을 한 번씩 써봐요. 손과 발이 따로 움직여도 괜찮아요. 잠깐 멈추고 코치와 다시 맞춰보면 돼요.",
    photo: "routine-mitts.jpg",
    alt: "복싱 링에서 코치와 미트 훈련하는 모습",
  },
  {
    title: "샌드백에서 한 번 더 연습하기",
    description: "미트에서 해본 동작을 샌드백 앞에서 내 속도로 반복해요. 혼자 해보니 헷갈리는 동작이 있으면 처음 자세부터 천천히 다시 해봐요.",
    photo: "routine-bag.jpg",
    alt: "목동점 샌드백 앞에서 연습하는 회원들",
    framing: "aspect-square object-cover object-[center_92%]",
  },
  {
    title: "체력운동으로 마무리",
    description: "마지막엔 맨몸이나 기구를 활용한 체력운동을 해요. 여러 동작을 돌아가며 하는 날도 있어요. 운동이 오랜만이라면 코치와 상의해서 첫날부터 무리하지 않도록 강도를 맞춰요.",
    photo: "routine-circuit.jpg",
    alt: "회원들이 함께 맨몸 체력운동을 하는 모습",
  },
];

export const routineBody = "<div class=\"mt-5 space-y-3 text-base leading-[1.8] text-zinc-200\"><p>복싱이 처음이라면 도착해서 코치에게 처음 왔다고 말씀해 주세요. 어디서 몸을 풀면 되는지부터 알려드려요.</p><p>줄넘기로 몸을 데우고, 기본 자세를 배운 뒤에는 미트와 샌드백도 쳐봐요. 목동점의 실제 수업 사진과 함께 운동 순서를 둘러보세요.</p></div>" +
  '<ol class="divide-y divide-white/15">' + routine.map(({ title, description, photo, alt, framing }, index) => `<li class="py-7"><h2 class="text-xl font-bold">${index + 1}. ${title}</h2><p class="mt-2.5 text-base leading-[1.8] text-zinc-200">${description}</p>${photo ? `<img src="/images/mokdong/profile/${photo}" alt="${alt}" loading="lazy" class="mt-4 block w-full rounded-xl ${framing ?? ""}">` : ""}</li>`).join("") + '</ol><section class="border-t border-white/15 pt-7"><h2 class="text-xl font-bold">영상으로 보는 목동점 수업</h2><video src="/images/mokdong/profile/routine-training-h264.mp4" controls playsinline preload="metadata" class="mt-4 aspect-video w-full rounded-xl bg-black" aria-label="스트롱복싱 목동점 운동 영상"></video></section>';

export default async function RoutineGuide({ fromWebsite = false }: { fromWebsite?: boolean }) {
  await connection();
  const saved = await getGuide("routine").catch(() => "");
  return (
    <article>
      <Link href={fromWebsite ? "/mokdong" : "/links/mokdong"} className="mb-6 inline-block text-sm text-zinc-300">{fromWebsite ? "← 목동점 홈페이지" : "← 목동점으로"}</Link>
      <header className="border-b border-white/15 pb-7">
        <h1 className="text-[1.75rem] font-black leading-tight tracking-tight sm:text-3xl">처음 오면 이렇게 운동해요</h1>
      </header>
      {saved ? <div className="blog-article-body [&_img]:max-w-full [&_video]:max-w-full" dangerouslySetInnerHTML={{ __html: saved }} /> : <>
        <div className="mt-5 space-y-3 text-base leading-[1.8] text-zinc-200">
          <p>복싱이 처음이라면 도착해서 코치에게 처음 왔다고 말씀해 주세요. 어디서 몸을 풀면 되는지부터 알려드려요.</p>
          <p>줄넘기로 몸을 데우고, 기본 자세를 배운 뒤에는 미트와 샌드백도 쳐봐요. 목동점의 실제 수업 사진과 함께 운동 순서를 둘러보세요.</p>
        </div>

      <ol role="list" className="divide-y divide-white/15">
        {routine.map(({ title, description, photo, alt, framing }, index) => (
          <li key={title} className="py-7">
            <h2 className="flex items-baseline gap-2.5 text-xl font-bold leading-snug tracking-tight">
              <span className="text-sm tabular-nums text-zinc-400">{index + 1}.</span>
              {title}
            </h2>
            <p className="mt-2.5 text-base leading-[1.8] text-zinc-200">{description}</p>
            {photo && <img src={"/images/mokdong/profile/" + photo} alt={alt} loading="lazy" className={"mt-4 block w-full rounded-xl " + (framing ?? "")} />}
          </li>
        ))}
      </ol>
      <section className="border-t border-white/15 pt-7">
        <h2 className="text-xl font-bold tracking-tight">영상으로 보는 목동점 수업</h2>
        <video controls playsInline preload="metadata" className="mt-4 aspect-video w-full rounded-xl bg-black" aria-label="스트롱복싱 목동점 운동 영상">
          <source src="/images/mokdong/profile/routine-training-h264.mp4" type="video/mp4" />
        </video>
      </section>
      </>}
      {fromWebsite && <Link href="/mokdong/facilities" className="mt-6 inline-block text-sm underline underline-offset-4">목동점 시설 둘러보기</Link>}
    </article>
  );
}
