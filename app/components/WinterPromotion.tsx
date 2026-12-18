import { ArrowUpRight } from "lucide-react";

export default function WinterPromotion({ branch }: { branch: "mokdong" | "sinjeong" }) {
  const isMokdong = branch === "mokdong";
  if (isMokdong && Date.now() >= Date.parse("2027-02-27T00:00:00+09:00")) return null;

  return (
    <a
      id={branch + "-winter-promotion"}
      href={isMokdong ? "/blog/mokdong-2027-winter-morning-class" : "/blog/sinjeong-2027-winter-kids-boxing"}
      className="group flex items-center justify-between gap-2 rounded-lg border border-sky-300/25 bg-[#152134] px-4 py-3.5 text-white transition-colors hover:border-sky-300/60 hover:bg-[#192a42]"
    >
      <span className="flex min-w-0 flex-col items-start gap-1 break-keep">
        <span className="text-xs font-bold text-sky-200">{isMokdong ? "목동점" : "신정점"} · 겨울방학 모집</span>
        <strong className="text-base leading-6 tracking-tight">{isMokdong ? "복싱 오전반" : "키즈복싱 특강"}</strong>
        <span className="text-[13px] leading-5 text-slate-200">{isMokdong ? "1.4–2.26 · 평일 " : "학생 대상 · "}<span className="whitespace-nowrap">오전 10시 / 11시</span></span>
      </span>
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
        <span className="sr-only">특강 자세히 보기</span>
        <ArrowUpRight aria-hidden="true" size={18} />
      </span>
    </a>
  );
}
