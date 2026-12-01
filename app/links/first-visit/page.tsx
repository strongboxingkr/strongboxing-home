import type { Metadata } from "next";
import Link from "next/link";

const title = "스트롱복싱 처음 오세요?";
const description = "몸풀기부터 미트와 샌드백까지, 스트롱복싱의 운동 순서와 초보자 코칭을 소개합니다.";

export const metadata: Metadata = {
  title: { absolute: `${title} | 스트롱복싱` },
  description,
  alternates: { canonical: "https://strongboxing.kr/links/first-visit" },
  openGraph: { title, description, images: [{ url: "/og.png" }] },
};

const routine = [
  ["가벼운 몸풀기", "스트레칭과 워밍업으로 몸을 풀어요."],
  ["줄넘기", "가볍게 뛰면서 리듬을 익히고 몸을 데워요."],
  ["기본 자세와 스텝", "코치와 함께 서는 자세와 발 움직임부터 익혀요."],
  ["미트 트레이닝", "코치가 잡아주는 미트에 배운 동작을 맞춰봐요."],
  ["샌드백 운동", "배운 동작을 자기 속도로 반복해요."],
  ["마무리 체력운동", "오늘 컨디션에 맞는 체력운동으로 마무리해요."],
];

export default function FirstVisitPage() {
  return (
    <main className="min-h-screen bg-[#16171A] px-5 py-10 text-white sm:py-14">
      <article className="mx-auto max-w-lg">
        <Link href="/links" className="inline-flex min-h-11 items-center text-sm text-zinc-300 hover:text-white">
          ← 링크 모음
        </Link>
        <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 leading-7 text-zinc-300">
          운동이 오랜만이어도 괜찮아요. 첫날엔 코치에게 복싱이 처음이라고 알려주세요.
          기본 자세와 발 움직임부터 배우고, 운동 강도는 체력과 진도에 맞춰 조절해요.
        </p>

        <section className="mt-10">
          <h2 className="text-xl font-bold">체육관에 오면 이렇게 운동해요</h2>
          <ol className="mt-4 list-decimal space-y-4 border border-white/10 bg-[#202126] py-5 pl-10 pr-5 marker:font-bold marker:text-[#FF8067]">
            {routine.map(([name, detail]) => (
              <li key={name} className="pl-1">
                <h3 className="font-bold">{name}</h3>
                <p className="mt-1 text-sm leading-6 text-zinc-300">{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-9">
          <h2 className="text-xl font-bold">처음 배우는 분에게 좋은 점</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-zinc-300">
            <li><strong className="text-white">내 일정에 맞춰 운동해요.</strong> 지점 운영시간 안에서 편한 시간에 방문해 운동을 시작할 수 있어요.</li>
            <li><strong className="text-white">코치가 진도를 맞춰줘요.</strong> 운동 중 자세를 봐주고, 익숙해진 동작부터 연습을 이어가요.</li>
            <li><strong className="text-white">기술과 체력을 함께 길러요.</strong> 미트와 샌드백으로 배운 동작을 써보고, 몸풀기와 마무리 운동으로 체력도 챙겨요.</li>
          </ul>
        </section>

        <Link href="/reservation" className="mt-9 flex min-h-12 items-center justify-center bg-[#FC5230] px-4 py-3 font-bold text-[#16171A] hover:bg-[#FF8067]">
          가까운 지점 방문 상담 예약
        </Link>
      </article>
    </main>
  );
}
