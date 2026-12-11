import { connection } from "next/server";
import { getGuide } from "@/lib/mokdong-guides";
import Link from "next/link";

const sections = [
  {
    title: "복싱 링과 샌드백",
    paragraphs: [
      "체육관에 들어오면 창가 쪽 복싱 링과 그 옆에 줄지어 걸린 샌드백이 보여요. 샌드백 앞쪽은 바닥이 넓게 트여 있어서 줄넘기로 몸을 풀거나, 거울을 보며 스텝을 연습하기 좋아요.",
      "처음 오시면 코치가 서는 자세와 발 움직임부터 같이 봐드려요.",
      "미트에서 한 번 맞춰본 동작을 샌드백에서 자기 속도로 다시 해보면, 수업에서 배운 걸 혼자서도 복습하기 한결 편해요.",
    ],
    photos: [
      ["gym", "창가 복싱 링과 러닝머신", "목동점 훈련 공간 전경"],
      ["facilities-class-bags", "여러 회원이 각자 샌드백 앞에서 운동하는 모습", "샌드백에서 배운 동작 복습하기"],
    ],
  },
  {
    title: "웨이트와 서킷 운동",
    paragraphs: [
      "복싱하고 나서 근력 운동도 하고 싶은 분들이 쓰실 수 있게 덤벨, 바벨, 케틀벨을 준비해뒀어요.",
      "메디신볼과 불가리안백도 있어서, 마무리 체력운동 때는 그날 구성에 따라 여러 동작을 번갈아 하는 서킷도 진행해요.",
      "수업이 끝나고 조금 더 운동하고 싶으시면 웨이트를 하거나 밴드로 스트레칭하셔도 돼요.",
      "줄넘기가 부담스러운 날엔 창가의 무동력 러닝머신에서 가볍게 걷는 걸로 몸을 풀어도 돼요. 두 대가 마련되어 있어 운동을 마치고 천천히 걸으며 숨을 고르기에도 좋아요.",
    ],
    photos: [
      ["weights", "덤벨, 바벨, 메디신볼과 불가리안백", "웨이트와 서킷 트레이닝 기구"],
      ["treadmills", "창가에 놓인 무동력 러닝머신 두 대", "무동력 러닝머신"],
    ],
  },
  {
    title: "인바디 측정",
    paragraphs: [
      "운동을 꾸준히 하다 보면 몸이 어떻게 달라졌는지 궁금할 때가 있죠.",
      "처음 운동을 시작할 때 인바디로 근육량과 체지방을 기록해두면, 나중에 다시 측정해서 어떻게 달라졌는지 살펴볼 수 있어요.",
    ],
    photos: [["inbody", "목동점 인바디 체성분 측정기", "인바디 측정 공간"]],
  },
  {
    title: "사물함과 샤워실",
    paragraphs: [
      "퇴근하거나 학교 끝나고 바로 오시면 들고 오는 짐이 있잖아요. 입구 쪽 사물함에 짐을 두고 운동하시면 돼요. 운동을 마친 뒤 씻고 가실 수 있게 샤워실도 마련해뒀어요.",
    ],
    photos: [
      ["lockers", "스트롱복싱 로고 아래 사물함", "입구 쪽 사물함"],
      ["shower", "목동점 샤워실 안쪽", "샤워실"],
    ],
  },
  {
    title: "처음 오시는 길",
    paragraphs: [
      "이대목동병원 버스정류장 맞은편, 한가람고 뒤편 우방빌딩 4층으로 오시면 돼요. 아래 사진에 보이는 스트롱복싱 간판이 목동점 입구예요. 방문 전에 운영시간이나 길이 궁금하시면 목동점 페이지에서 확인하실 수 있어요.",
    ],
    photos: [["entrance", "스트롱복싱 목동점 입구", "우방빌딩 4층 목동점 입구"]],
  },
];

export const facilityBody = "<div class=\"mt-5 space-y-3 text-base leading-[1.8] text-zinc-200\"><p>안녕하세요, 스트롱복싱 목동점입니다.</p><p>처음 오기 전엔 어디서 운동하는지, 복싱 수업이 끝나고도 기구를 쓸 수 있는지 궁금하실 수 있어요. 목동점에 오시면 어떤 공간을 쓰게 되는지, 실제 사진과 함께 소개해드릴게요.</p></div>" +
  sections.map(({ title, paragraphs, photos }) => `<section class="mt-8 border-t border-white/15 pt-6"><h2 class="text-xl font-bold">${title}</h2><div class="mt-3 space-y-3 text-base leading-[1.8] text-zinc-200">${paragraphs.map(text => `<p>${text}</p>`).join("")}</div><div class="mt-4 grid gap-4">${photos.map(([file, alt, caption]) => `<figure><img src="/images/mokdong/profile/${file}.jpg" alt="${alt}" loading="lazy" class="w-full rounded-lg"><figcaption class="mt-1.5 text-sm text-zinc-400">${caption}</figcaption></figure>`).join("")}</div></section>`).join("");

export default async function FacilitiesGuide({ fromWebsite = false }: { fromWebsite?: boolean }) {
  await connection();
  const saved = await getGuide("facilities").catch(() => "");
  return (
    <article>
      <Link href={fromWebsite ? "/mokdong" : "/links/mokdong"} className="mb-4 inline-block text-sm text-zinc-300">{fromWebsite ? "← 목동점 홈페이지" : "← 목동점 링크"}</Link>
      <h1 className="text-3xl font-black tracking-tight">목동점 시설 둘러보기</h1>
      {saved ? <div className="blog-article-body [&_img]:max-w-full [&_video]:max-w-full" dangerouslySetInnerHTML={{ __html: saved }} /> : <>
      <div className="mt-5 space-y-3 text-base leading-[1.8] text-zinc-200">
        <p>안녕하세요, 스트롱복싱 목동점입니다.</p>
        <p>처음 오기 전엔 어디서 운동하는지, 복싱 수업이 끝나고도 기구를 쓸 수 있는지 궁금하실 수 있어요. 목동점에 오시면 어떤 공간을 쓰게 되는지, 실제 사진과 함께 소개해드릴게요.</p>
      </div>
      {sections.map(({ title, paragraphs, photos }) => (
        <section key={title} className="mt-8 border-t border-white/15 pt-6">
          <h2 className="text-xl font-bold">{title}</h2>
          <div className="mt-3 space-y-3 text-base leading-[1.8] text-zinc-200">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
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
      </>}
      <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-sm">
        <Link href="/mokdong" className="underline underline-offset-4">운영시간·지도 보기</Link>
        <Link href={fromWebsite ? "/mokdong/routine" : "/links/mokdong/routine"} className="underline underline-offset-4">첫 방문 운동 순서 보기</Link>
      </div>
    </article>
  );
}
