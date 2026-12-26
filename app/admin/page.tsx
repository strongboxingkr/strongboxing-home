import {redirect} from "next/navigation";
import Today from "./Today";
import {selection,type Search} from "./today/writing";

export default async function AdminPage({searchParams}:{searchParams:Promise<Search>}) {
  const search=await searchParams;
  if(typeof search.edit==="string" && search.edit) redirect("/admin/home-blog?edit="+encodeURIComponent(search.edit));
  return (
    <main className="mx-auto max-w-4xl px-3 py-6 sm:px-6 sm:py-12">
      <Today initial={selection(search)}/>
        <nav aria-label="관리자 메뉴" className="mb-8 grid gap-4">
          <a href="/admin/insights" className="rounded-xl bg-[#192b49] px-5 py-4 text-white"><strong>지점별 홍보 성과 →</strong><span className="mt-1 block text-sm text-slate-200">지역 검색 순위 · 추천 키워드 · 홍보 링크 · 예약과 등록</span></a>
          <div className="grid gap-2">
            <h2 className="text-sm font-bold text-zinc-700">글·영상</h2>
            <div className="flex flex-wrap gap-2"><a href="/admin/blog-auto" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">블로그 자동화</a>
              <a href="/admin/home-blog" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800">홈페이지 글 관리</a>
              <a href="/admin/naver-blog" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">네이버 글 관리</a>
              <a href="/admin/naver-planner" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">블로그 기획</a>
              <a href="/admin/reels" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">스트롱 클립</a></div>
          </div>
          <div className="grid gap-2">
            <h2 className="text-sm font-bold text-zinc-700">지점·상담</h2>
            <div className="flex flex-wrap gap-2"><a href="/admin/mokdong-profile" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">지점 프로필 관리</a>
              <a href="/admin/branch-info" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">지점 정보</a>
              <a href="/admin/consultations" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">예약·상담</a>
              <a href="/admin/replies" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">상담 답변</a>
              <a href="/admin/accounts" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">계정 정보</a></div>
          </div>
          <div className="grid gap-2">
            <h2 className="text-sm font-bold text-zinc-700">마케팅·리뷰</h2>
            <div className="flex flex-wrap gap-2"><a href="/admin/marketing" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">마케팅 템플릿</a>
              <a href="/admin/ads" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">광고 자료</a>
              <a href="/admin/naver-reviews" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">네이버 리뷰</a>
              <a href="/admin/review-replies" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-800 hover:border-blue-500">리뷰 답변</a></div>
          </div>
        </nav>


      <a className="text-slate-600" href="/">← 홈페이지로</a>
    </main>
  );
}
