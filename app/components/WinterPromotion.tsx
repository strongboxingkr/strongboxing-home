export default function WinterPromotion({ branch }: { branch: "mokdong" | "sinjeong" }) {
  const isMokdong = branch === "mokdong";
  if (isMokdong && Date.now() >= Date.parse("2027-02-27T00:00:00+09:00")) return null;

  return (
    <a
      id={branch + "-winter-promotion"}
      href={isMokdong ? "/blog/mokdong-2027-winter-morning-class" : "/blog/sinjeong-2027-winter-kids-boxing"}
      className="group flex items-center gap-3 rounded-xl border border-blue-300/35 bg-[#17243e] px-4 py-3.5 text-white transition-colors hover:border-blue-300/75 hover:bg-[#1c2d4b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 sm:gap-5 sm:px-5"
    >
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-blue-200/10 text-lg sm:size-10">📢</span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-4">
        <strong className="break-keep text-sm leading-snug sm:text-base">{isMokdong ? "목동점 · 겨울방학 오전반 모집" : "신정점 · 겨울방학 키즈복싱 특강 모집"}</strong>
        <span className="text-xs leading-relaxed text-blue-100 sm:text-sm">{isMokdong ? "1.4–2.26 · 평일 오전 10시 / 11시" : "학생 모집 · 오전 10시 / 11시"}</span>
      </span>
      <span className="shrink-0 text-sm font-bold text-blue-100"><span className="sr-only sm:not-sr-only">특강 자세히 보기 </span><span aria-hidden="true">→</span></span>
    </a>
  );
}
