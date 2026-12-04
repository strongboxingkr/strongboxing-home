import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "스트롱복싱 목동점 시설 사진" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong/facilities" },
};

const photos = [
  ["gym","창가 쪽 복싱 링, 러닝머신과 샌드백","복싱 링과 러닝머신"],
  ["bags","샌드백이 나란히 걸린 훈련 공간","샌드백과 기본기 연습 공간"],
  ["weights","덤벨, 바벨, 메디신볼과 불가리안백을 갖춘 운동 공간","웨이트와 서킷 트레이닝 공간"],
  ["treadmills","목동점 창가의 무동력 러닝머신 두 대","무동력 러닝머신"],
  ["inbody","목동점 인바디 체성분 측정기","인바디 측정 공간"],
  ["lockers","스트롱복싱 로고 아래 사물함","사물함"],
  ["shower","목동점 샤워실 안쪽","샤워실"],
  ["entrance","스트롱복싱 목동점 입구","우방빌딩 4층 목동점 입구"],
];

export default function MokdongFacilitiesPage() {
  return (
    <article>
      <Link href="/links/mokdong" className="mb-4 inline-block text-sm text-zinc-300">← 목동점 링크</Link>
      <h1 className="text-3xl font-black tracking-tight">목동점 시설 사진</h1>
      <div className="mt-5 space-y-6">
        {photos.map(([file, alt, caption], index) => (
          <figure key={file}>
            <img src={"/images/mokdong/profile/" + file + ".jpg"} alt={alt} loading={index === 0 ? "eager" : "lazy"} className="w-full rounded-lg" />
            <figcaption className="mt-2 text-zinc-300">{caption}</figcaption>
            {file === "weights" && <p className="mt-1 text-zinc-300">덤벨과 바벨로 웨이트를 할 수 있어요. 케틀벨, 메디신볼, 불가리안백을 써서 여러 동작을 번갈아 하는 서킷 운동도 해요.</p>}
          </figure>
        ))}
      </div>
    </article>
  );
}
