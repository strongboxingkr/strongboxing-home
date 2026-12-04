import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "처음 오면 이렇게 운동해요 | 스트롱복싱 목동점" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong/routine" },
};

const routine = [
  {
    title: "스트레칭으로 몸 풀기",
    description: "체육관에 오시면 먼저 가볍게 몸을 풀어요. 어깨나 허리가 뻣뻣한 날엔 서두르지 말고 편한 범위에서 움직여보세요. 평소 불편한 곳이 있다면 시작하기 전에 코치에게 말씀해 주세요.",
  },
  {
    title: "줄넘기로 워밍업",
    description: "몸이 조금 풀리면 줄넘기를 해요. 처음에는 줄에 자꾸 걸리는 게 자연스러워요. 몇 번 연속으로 넘는지 신경 쓰기보다, 편한 속도로 뛰다가 숨이 차면 잠깐 쉬고 다시 시작하면 돼요.",
    photo: "routine-rope.jpg",
    alt: "목동점에서 줄넘기하는 회원들",
  },
  {
    title: "코치와 기본 자세 맞춰보기",
    description: "복싱이 처음이면 코치가 옆에서 먼저 자세를 보여드려요. 그대로 따라 해보고, 발 움직임이 어색하면 스텝을 다시 맞춰봐요. 하다 보면 어디서 자꾸 균형이 무너지는지 알게 되는데, 그 부분부터 같이 잡아드려요.",
    photo: "routine-basics.jpg",
    alt: "목동점 코치와 회원이 나란히 복싱 기본 자세를 연습하는 모습",
  },
  {
    title: "미트에 배운 동작 써보기",
    description: "자세가 조금 익숙해지면 코치가 미트를 잡아드려요. 미트 앞에 서면 마음이 급해지기도 하는데, 처음엔 천천히 하나씩 맞춰봐도 충분해요. 어려운 부분은 중간에 멈춰서 다시 맞춰봅니다.",
    photo: "routine-mitts.jpg",
    alt: "복싱 링에서 코치와 미트 훈련하는 모습",
  },
  {
    title: "샌드백에서 한 번 더 연습",
    description: "미트에서 해본 동작을 샌드백 앞에서 자기 속도로 반복해요. 코치와 할 때는 됐는데 혼자 하니 헷갈릴 수 있어요. 그럴 땐 처음 배운 동작으로 돌아가서 다시 해보면 돼요.",
    photo: "routine-bag.jpg",
    alt: "목동점 샌드백 앞에서 연습하는 회원들",
    framing: "aspect-square object-cover object-[center_92%]",
  },
  {
    title: "체력운동으로 마무리",
    description: "마지막엔 그날 컨디션에 맞춰 근력·체력운동을 해요. 맨몸으로 하는 날도 있고, 기구를 써서 동작을 돌아가며 하는 서킷을 할 때도 있어요. 운동이 오랜만이라면 첫날부터 무리하지 않도록 강도를 같이 맞춰드려요.",
    photo: "routine-circuit.jpg",
    alt: "회원들이 함께 맨몸 체력운동을 하는 모습",
  },
];

export default function MokdongRoutinePage() {
  return (
    <article>
      <Link href="/links/mokdong" className="mb-4 inline-block text-sm text-zinc-300">← 목동점 링크</Link>
      <h1 className="text-3xl font-black tracking-tight">처음 오면 이렇게 운동해요</h1>
      <p className="mt-4 leading-7 text-zinc-300">처음 오시면 뭘 해야 할지 몰라서 입구에서 잠깐 망설일 수 있어요. 그때는 코치에게 처음 왔다고 말씀해 주세요. 몸 푸는 곳부터 알려드리고, 기본 자세는 옆에서 같이 맞춰봐요. 목동점에서 보통 어떤 순서로 운동하는지 실제 수업 사진과 함께 보여드릴게요.</p>
      <ol className="mt-7 list-decimal space-y-8 pl-5 marker:font-bold">
        {routine.map(({ title, description, photo, alt, framing }) => (
          <li key={title} className="pl-1">
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-2 leading-7 text-zinc-300">{description}</p>
            {photo && <img src={"/images/mokdong/profile/" + photo} alt={alt} loading="lazy" className={"mt-3 w-full rounded-lg " + (framing ?? "")} />}
          </li>
        ))}
      </ol>
      <h2 className="mb-3 mt-8 text-xl font-bold">목동점 운동 영상</h2>
      <video controls playsInline preload="none" className="w-full rounded-lg bg-black" aria-label="스트롱복싱 목동점 운동 영상">
        <source src="/images/mokdong/profile/routine-training-h264.mp4" type="video/mp4" />
      </video>
    </article>
  );
}
