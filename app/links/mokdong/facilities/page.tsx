import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "스트롱복싱 목동점 시설 안내" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong/facilities" },
};

const sections = [
  {
    title: "복싱 링과 샌드백",
    description: "창가 쪽에는 복싱 링이 있고, 그 옆에는 샌드백이 나란히 걸려 있어요. 처음 오시면 코치와 기본 자세와 스텝부터 익히고, 배운 동작은 미트와 샌드백에서 연습해요.",
    photos: [
      ["gym", "창가 복싱 링과 러닝머신", "목동점 훈련 공간 전경"],
      ["bags", "샌드백이 나란히 걸린 훈련 공간", "샌드백과 기본기 연습 공간"],
    ],
  },
  {
    title: "웨이트와 서킷 운동",
    description: "덤벨, 바벨, 케틀벨과 메디신볼이 있어요. 체력운동 때는 여러 동작을 번갈아 하는 서킷도 하고, 수업이 끝난 뒤엔 기구를 이용해 웨이트나 스트레칭을 더 하실 수 있어요. 창가에는 무동력 러닝머신 두 대가 있어요.",
    photos: [
      ["weights", "덤벨, 바벨, 메디신볼과 불가리안백", "웨이트와 서킷 트레이닝 기구"],
      ["treadmills", "창가에 놓인 무동력 러닝머신 두 대", "무동력 러닝머신"],
    ],
  },
  {
    title: "인바디 측정",
    description: "체성분을 확인할 수 있는 인바디 측정기가 있어요. 운동을 시작할 때 몸 상태를 기록해두고, 꾸준히 운동하면서 변화를 비교해볼 수 있어요.",
    photos: [["inbody", "목동점 인바디 체성분 측정기", "인바디 측정 공간"]],
  },
  {
    title: "사물함과 샤워실",
    description: "들어오면 입구 쪽에 사물함이 있어요. 짐을 두고 운동하시면 되고, 운동을 마친 뒤에는 샤워실을 이용할 수 있어요.",
    photos: [
      ["lockers", "스트롱복싱 로고 아래 사물함", "입구 쪽 사물함"],
      ["shower", "목동점 샤워실 안쪽", "샤워실"],
    ],
  },
  {
    title: "처음 오시는 길",
    description: "이대목동병원 버스정류장 맞은편, 한가람고 뒤편 우방빌딩 4층이에요. 아래 목동점 페이지에서 운영시간과 지도를 확인할 수 있어요.",
    photos: [["entrance", "스트롱복싱 목동점 입구", "우방빌딩 4층 목동점 입구"]],
  },
];

export default function MokdongFacilitiesPage() {
  return (
    <article>
      <Link href="/links/mokdong" className="mb-4 inline-block text-sm text-zinc-300">← 목동점 링크</Link>
      <h1 className="text-3xl font-black tracking-tight">목동점 시설 둘러보기</h1>
      <p className="mt-3 leading-7 text-zinc-300">목동점에 처음 오시는 분들을 위해 운동하는 공간부터 사물함, 샤워실까지 실제 사진으로 보여드릴게요.</p>
      {sections.map(({ title, description, photos }) => (
        <section key={title} className="mt-8 border-t border-white/15 pt-6">
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="mt-2 leading-7 text-zinc-300">{description}</p>
          <div className="mt-4 grid gap-4">
            {photos.map(([file, alt, caption]) => (
              <figure key={file}>
                <img src={"/images/mokdong/profile/" + file + ".jpg"} alt={alt} loading={file === "gym" ? "eager" : "lazy"} className="w-full rounded-lg" />
                <figcaption className="mt-1.5 text-sm text-zinc-400">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm">
        <Link href="/mokdong" className="underline underline-offset-4">운영시간·지도 보기</Link>
        <Link href="/links/mokdong/routine" className="underline underline-offset-4">첫 방문 운동 순서 보기</Link>
      </div>
    </article>
  );
}
