"use client";
import {useState,useEffect} from "react";
type PickData={declines:number;context?:string;name:string;term:string;slug:string;reason:string;last:string;title:string};
export default function Today({apply}:{apply:(p:PickData)=>void}){
  const [pick,setPick]=useState<PickData|null>();
  const [source,setSource]=useState("naver_blog");
  const [result,setResult]=useState("");
  useEffect(()=>{
    const refresh=()=>fetch("/admin/today",{cache:"no-store"}).then(r=>r.json()).then(p=>{setPick(p);setResult("")}).catch(()=>setPick(null));
    void refresh();
    const timer=setInterval(refresh,900000);
    return ()=>clearInterval(timer);
  },[]);
  async function copy(){
    if(!pick)return;
    const link="https://strongboxing.kr/"+pick.slug+"?"+new URLSearchParams({utm_source:source,utm_medium:"social",utm_campaign:"local_"+pick.slug,utm_term:pick.term});
    try{await navigator.clipboard.writeText(link);setResult("복사 완료")}catch{setResult(link)}
  }
  return <section className="mb-8 rounded-3xl bg-[#14233e] p-5 text-white sm:p-8">
    <div className="flex flex-wrap justify-between gap-2 text-sm"><strong className="text-amber-300">오늘의 홍보 추천</strong><a href="/admin/insights">지점별 성과 보기 →</a></div>
    {pick?<>{pick.declines>0&&<a href="/admin/insights#opportunities" className="mt-4 block rounded-xl bg-orange-100 p-3 font-bold text-orange-950">지역 검색 순위가 떨어지거나 상위 5개에서 빠진 검색어 {pick.declines}개 확인 →</a>}<h2 className="mt-5 text-2xl font-black tracking-tight sm:text-4xl">{pick.name} · {pick.term}</h2>
      <p className="mt-3 text-slate-200">{pick.reason}</p>
      {pick.context&&<p className="mt-2 text-sm text-amber-200">{pick.context}</p>}
      <p className="mt-1 text-xs text-slate-300">{pick.last} 지역 검색 순위와 주간 관심도 상승, 홈페이지 웹문서 노출을 반영 · 동점은 날짜별 순환</p>
      <div className="my-5 rounded-xl bg-white/10 p-4"><p className="mb-1 text-xs text-slate-300">추천 제목</p><strong>{pick.title}</strong></div>
      <div className="flex flex-wrap gap-2 text-sm font-bold">
        <button type="button" className="rounded-xl bg-amber-300 px-4 py-3 text-slate-950" onClick={()=>apply(pick)}>블로그 글 작성 ↓</button>
        <select aria-label="홍보 채널" value={source} onChange={e=>{setSource(e.target.value);setResult("")}} className="rounded-xl bg-white px-3 py-3 text-slate-900">
          <option value="naver_blog">네이버 블로그</option><option value="naver_place">네이버 플레이스</option><option value="instagram">인스타그램</option><option value="kakao">카카오톡</option>
        </select>
        <button type="button" className="rounded-xl border border-slate-400 px-4 py-3" onClick={copy}>{result==="복사 완료"?result:"홍보 링크 복사"}</button>
      </div>
      <a className="mt-4 inline-block text-sm underline underline-offset-4" href="/admin/insights#opportunities">지점별 순위 변화와 새 키워드 보기 →</a>
      {result.startsWith("https")&&<input aria-label="직접 복사" className="mt-3 w-full bg-white p-2 text-black" readOnly value={result} onFocus={e=>e.target.select()}/>}
    </>:<p className="mt-4">{pick===undefined?"최근 순위 확인 중…":"최근 이틀간 유효한 순위 자료가 없어 추천을 쉬고 있어요. 지점별 성과에서 수집 상태를 확인해 주세요."}</p>}
  </section>
}