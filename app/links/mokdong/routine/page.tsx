import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "처음 오면 이렇게 운동해요 | 스트롱복싱 목동점" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong/routine" },
};

const routine = [
  { text: "스트레칭으로 몸을 풀어요." },
  { text: "줄넘기로 가볍게 몸을 데워요.", photo: "routine-rope.jpg", alt: "목동점에서 줄넘기하는 회원들" },
  { text: "코치랑 기본 자세와 스텝을 맞춰봐요.", photo: "routine-basics.jpg", alt: "목동점 코치와 회원이 나란히 복싱 기본 자세를 연습하는 모습" },
  { text: "코치가 잡아주는 미트에 배운 동작을 해봐요.", photo: "routine-mitts.jpg", alt: "복싱 링에서 코치와 미트 훈련하는 모습" },
  { text: "샌드백 앞에서 오늘 배운 걸 반복해요.", photo: "routine-bag.jpg", alt: "목동점 샌드백 앞에서 연습하는 회원들" },
  { text: "컨디션에 맞춰 서킷 같은 체력 운동을 하고 마쳐요.", photo: "routine-circuit.jpg", alt: "회원들이 함께 맨몸 체력운동을 하는 모습" },
];

export default function MokdongRoutinePage() {
  return (
    <article>
      <Link href="/links/mokdong" className="mb-4 inline-block text-sm text-zinc-300">← 목동점 링크</Link>
      <h1 className="text-3xl font-black tracking-tight">처음 오면 이렇게 운동해요</h1>
      <p className="mt-3 leading-7 text-zinc-300">복싱이 처음이면 오셔서 코치에게 말씀해 주세요. 기본 자세부터 천천히 같이 해봐요.</p>
      <ol className="mt-5 list-decimal space-y-4 pl-5 leading-7">
        {routine.map(({ text, photo, alt }) => (
          <li key={text}>{text}{photo && <img src={"/images/mokdong/profile/" + photo} alt={alt} loading="lazy" className="mt-2 w-full rounded-lg" />}</li>
        ))}
      </ol>
      <h2 className="mb-3 mt-8 text-xl font-bold">목동점 운동 영상</h2>
      <video controls playsInline preload="none" className="w-full rounded-lg bg-black" aria-label="스트롱복싱 목동점 운동 영상">
        <source src="/images/mokdong/profile/routine-training.mp4" type="video/mp4" />
      </video>
    </article>
  );
}
