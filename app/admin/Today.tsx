"use client";
import { createPortal } from "react-dom";
import NaverEditor, {generateNaverDraft, type NaverDraft} from "./naver-blog/NaverEditor";
import {useEffect,useState,useRef} from "react";
import {ArrowUpRight,Check,Copy,PenLine,ChevronRight,RefreshCw} from "lucide-react";
import {steps,channels,copyFor,type Channel} from "./today/plan";
import type {Report} from "./today/route";
import Summary from "./today/Summary";
import s from "./today/day.module.css";

export type WritingPick={name:string;term:string;title:string};
export default function Today({apply,generating,currentTitle}:{
  apply:(p:WritingPick, onStart?:()=>void)=>Promise<void>; generating:boolean; currentTitle:string;
}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [naver,setNaver]=useState<NaverDraft>();
 const [writing,setWriting]=useState(false);
 const [naverError,reportNaverError]=useState("");
 const [data,setData]=useState<Report>();
 const [slug,select]=useState("");
 const [term,choose]=useState("");
 const [topic,change]=useState<number>();
 const [channel,open]=useState<Channel>();
 const [source,setSource]=useState("naver_blog");
 const [version,cycle]=useState(0);
 const [draft,setDraft]=useState("");
 const edits=useRef(new Map<string,string>());
 const currentDay=useRef("");
 const [message,tell]=useState("");
 const [manual,setManual]=useState("");
 const [error,warn]=useState("");
 const [savingLog,lock]=useState(false);
 const saving=savingLog||writing||generating;
 const pending=useRef(false);
 async function reload(){
   const r=await fetch("/admin/today",{cache:"no-store"});
   if(!r.ok||!r.headers.get("content-type")?.includes("application/json"))throw Error();
   const report:Report=await r.json();
   if(currentDay.current&&currentDay.current!==report.today){
     select("");choose("");change(undefined);open(undefined);cycle(0);setManual("");tell("");
   }
   currentDay.current=report.today;
   setData(report);warn("");
   return report;
 }
 useEffect(()=>{
   const refresh=()=>{if(!pending.current&&!document.hidden)void reload().catch(()=>warn("자료를 열지 못했어요. 새로고침하거나 다시 로그인해 주세요."))};
   refresh();
   document.addEventListener("visibilitychange",refresh);
   const timer=setInterval(refresh,300000);
   return ()=>{clearInterval(timer);document.removeEventListener("visibilitychange",refresh)};
 },[]);
 if(!data)return <section className={s.root}><b role="status">{error||"오늘 할 일을 불러오고 있어요…"}</b>{error&&<button type="button" onClick={()=>location.reload()}>새로고침</button>}</section>;
 const {today,branches,done}=data;
 const b=branches.find(x=>x.slug===(slug||data.pick))!;
 const checked=done.filter(d=>d.slug===b.slug);
 const pinned=checked[0];
 const choice=b.choices.find(x=>x.term===(pinned?.term||term||b.first))!;
 const id=pinned?.topic??topic??choice.topic;
 const info=copyFor(b.slug,b.name,choice.term,id,channel??"home");
 const draftKey=[today,b.slug,choice.term,id].join("|")+"|";
 const resume=naver?.branch===b.name && naver.keyword===choice.term && naver.topic===info.title;
 const homeReady=currentTitle===info.title;
 const pick={name:b.name,term:choice.term,title:info.title};
 async function writeNaver(show=true){
   if(saving || pending.current) return;
   if(resume){if(show)dialog.current?.showModal();return}
   if(show && naver && !confirm("다른 주제로 작성하면 열어둔 네이버 초안이 교체돼요. 계속할까요?"))return;
   pending.current=true;
   setWriting(true);
   reportNaverError("");
   tell("");
   try{
     const article=await generateNaverDraft(b.name,choice.term,info.title);
     setNaver(article);
     if(show) requestAnimationFrame(()=>{dialog.current?.showModal();dialog.current?.scrollTo(0,0)});
   }catch{
     reportNaverError("네이버 본문을 만들지 못했어요. 잠시 후 다시 눌러 주세요.");
   }finally{
     pending.current=false;
     setWriting(false);
   }
 }
 const active=channel?checked.some(x=>x.channel===channel):false;
 const quiet=branches.filter(x=>x.quiet&&!done.some(d=>d.slug===x.slug));
 const declines=branches.flatMap(x=>x.choices.filter(t=>t.drop||t.dailyDrop)).length;
 const reset=()=>{reportNaverError("");open(undefined);change(undefined);tell("");cycle(0);setManual("");setDraft("")};
 function pickBranch(value:string){select(value);choose("");reset()}
 async function copy(value:string,label:string){
   try{await navigator.clipboard.writeText(value);tell(label+" 복사 완료");setManual("")}
   catch{setManual(value);tell("아래 내용을 길게 눌러 복사하세요.")}
 }
 function begin(key:Channel){
   select(b.slug);choose(choice.term);change(id);setManual("");tell("");open(channel===key?undefined:key);
   const content=copyFor(b.slug,b.name,choice.term,id,key);
   setSource(key==="home"?"naver_blog":key);
   setDraft(edits.current.get(draftKey+key)??content.text);
 }
 async function complete(){
   if(!channel||pending.current)return;
   pending.current=true;lock(true);
   try{
     const r=await fetch("/admin/today",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({day:today,slug:b.slug,term:choice.term,topic:id,channel,done:!active})});
     await reload();
     if(!r.ok)throw Error();
     reset();
   }catch{warn("저장 상태를 확인해 주세요. 날짜가 바뀌었거나 다른 기기에서 수정했을 수 있어요.")}
   finally{pending.current=false;lock(false)}
 }
 const link="https://strongboxing.kr/"+b.slug+"?"+new URLSearchParams({utm_source:source,utm_medium:"social",utm_campaign:"local_"+b.slug,utm_term:choice.term});
 return <section className={s.root} id="daily" aria-label="오늘의 홍보">
 <div className={s.top}><strong>오늘 할 일 <small>{today.slice(5).replace("-",".")} {["월","화","수","목","금","토","일"][data.weekday]}요일</small></strong>
 <a href="/admin/insights">지점별 성과 <ArrowUpRight size={16}/></a></div>
 {error&&<p role="alert">{error}</p>}
 <div className={s.tabs}>{branches.map(x=><button type="button" disabled={saving} aria-pressed={b.slug===x.slug} key={x.slug} onClick={()=>{if(x.slug!==b.slug)pickBranch(x.slug)}}>{x.name}</button>)}</div>
 <div className={s.hero}>
 <div className={s.top}><span>{b.slug===data.pick?"오늘 추천":"선택한 지점"} · {b.name}</span>
 <span aria-live="polite">{checked.length===steps.length?"오늘 홍보 완료":checked.length+" / "+steps.length+" 완료"}</span></div>
 <h2>{choice.term}</h2>
 <div>{info.title.slice(choice.term.length+2)}</div>
 <p>{choice.asOf?("네이버 지역 검색 "+(choice.local==="미확인"?"상위 5개 미확인":choice.local)+(choice.drop?" · 지난주보다 하락":choice.dailyDrop?" · 직전보다 하락":"")):"최근 지역 검색 자료가 없어요."} {choice.web&&choice.link?.startsWith("https://strongboxing.kr/")&&<> · <a className={s.hit} href={choice.link} rel="noreferrer" target="_blank">홈페이지 {choice.web}번째 ↗</a></>}</p>
 <div className={s.tools}>
 <select aria-label="검색어 선택" disabled={!!pinned||saving} value={choice.term} onChange={e=>{select(b.slug);choose(e.target.value);reset()}}>{b.choices.map(t=><option key={t.term}>{t.term}</option>)}</select>
 {!pinned&&choice.alternatives.length>1&&<button type="button" disabled={saving} onClick={()=>{const i=(version+1)%choice.alternatives.length;reset();cycle(i);change(choice.alternatives[i])}}><RefreshCw size={14}/> 다른 주제</button>}
 </div>
 {pinned&&<p>완료한 일이 있어 오늘은 이 주제로 이어가요.</p>}
 </div>
 {(choice.repeated||choice.similar||data.postError||choice.recentUse)&&<aside>{data.postError?"기존 글을 확인하지 못했어요.":choice.repeated?"최근 주제를 모두 다뤘어요. 새 사례로 바꿔 주세요.":choice.similar?"최근 비슷한 글 · "+choice.similar:"최근 14일 안에 홍보한 검색어예요."}</aside>}
 <p>{data.weekday===6?"일요일은 이번 달 성적표도 확인하세요. ":""}{homeReady||resume?"아래에서 초안을 확인하세요. 실제로 게시한 뒤 완료를 체크하세요.":"지점과 주제를 확인하고 아래 버튼을 누르세요."}</p>
 {data.logError&&<aside>완료 기록을 열 수 없어 체크를 잠시 중지했어요.</aside>}
 <div className={s.editor}>
 {(!homeReady||!resume)&&<button type="button" className={s.main} disabled={saving} onClick={()=>{
   if(homeReady) { void writeNaver(); return }
   if(!resume && naver && !confirm("다른 주제의 네이버 글이 열려 있어요. 새 글로 교체할까요?"))return;
   void apply(pick,()=>{if(!resume)void writeNaver(false)});
 }}>
 <PenLine size={17}/>{generating||writing?"AI가 본문을 작성하고 있어요…":homeReady?"네이버 글도 작성":resume?"홈페이지 글도 작성":"홈페이지 + 네이버 한 번에 작성"}
 </button>}
 {!(homeReady||resume||writing||generating)&&<p>선택한 주제로 AI 초안 2개를 만들어요. 자동 게시되지 않아요.</p>}
 <div role="status" className="space-y-2">
 {generating&&<span>홈페이지 작성 중…</span>}
 {writing&&<span>네이버 블로그 작성 중…</span>}
 {homeReady&&<button type="button" className="w-full border border-slate-300 bg-white py-3" onClick={()=>void apply(pick)}>홈페이지 본문 보기 <ChevronRight size={16}/></button>}
 {resume&&<button type="button" className="w-full border border-slate-300 bg-white py-3" onClick={()=>dialog.current?.showModal()}>네이버 본문 보기 · 복사 <ChevronRight size={16}/></button>}
 </div>
 {naverError&&<div role="alert">{naverError}</div>}
 </div>
 <div className={s.tasks}>
 {steps.map((key,i)=>{
 const ok=checked.some(t=>t.channel===key);
 return <div key={key}>
 <button type="button" className={s.task} aria-expanded={channel===key} disabled={saving} onClick={()=>begin(key)}>
 <span className={ok?s.yes:""}>{ok?<Check size={16}/>:i+1}</span>
 <strong>{channels[key]} {key==="home"||key==="naver_blog"?"글 작성":key==="instagram"?"문구 만들기":"만들기"}</strong>
 {ok&&<small>완료</small>}<ChevronRight size={18}/></button>
 {key===channel&&<div className={s.editor}>
 {key==="home"||key==="naver_blog"?<>
 <b>{info.title}</b>
 {key==="home"?<>
 <p>기존 홈페이지 편집기에 제목, 글 주소, 설명과 본문을 채워요. 사진을 넣고 검토한 뒤 저장하세요.</p>
 <button type="button" className={s.main} disabled={saving} onClick={()=>void apply(pick)}><PenLine size={16}/>{generating?"홈페이지 본문 작성 중…":homeReady?"작성 중인 본문 보기":"홈페이지 AI로 본문 작성"}</button>
 </>:<>
 <p>네이버 블로그 작성기에서 제목, 본문, 해시태그를 만들어요. 내용을 확인하고 복사해 네이버에 올려 주세요.</p>
 <button type="button" className={s.main} disabled={saving} onClick={()=>void writeNaver()}><PenLine size={16}/>{writing?"네이버 본문 작성 중…":resume?"네이버 작성기 다시 열기":"네이버 AI로 본문 작성"}</button>
 </>}
 </>:<>
 {key==="instagram"&&<p>영상 아이디어 · {info.shot}</p>}
 <textarea aria-label="홍보 문구" rows={7} value={draft} onChange={e=>{edits.current.set(draftKey+key,e.target.value);setDraft(e.target.value);tell("");setManual("")}}/>
 <button type="button" className={s.main} disabled={!draft.trim()} onClick={()=>copy(draft,"문구")}><Copy size={16}/> 문구 복사</button>
 </>}
 {key!=="home"&&<div className={s.tools}>
 <select aria-label="홍보 채널" value={source} onChange={e=>{setSource(e.target.value);tell("");setManual("")}}>
 <option value="naver_blog">네이버 블로그</option><option value="naver_place">네이버 플레이스</option><option value="instagram">인스타그램</option><option value="kakao">카카오톡</option>
 </select>
 <button type="button" onClick={()=>copy(link,"링크")}>홍보 링크 복사</button>
 </div>}
 {manual&&<textarea aria-label="직접 복사" readOnly value={manual} onFocus={e=>e.target.select()}/>}
 <b role="status">{message}</b>
 {key!=="home"&&<p>{key==="naver_blog"?"본문에 홈페이지 링크가 이미 있으면 따로 붙이지 않아도 돼요.":source==="instagram"?"링크를 프로필에 넣고 문구를 확인하세요.":"링크를 게시글 끝이나 예약 안내에 붙여 주세요."}</p>}
 <button type="button" disabled={saving||data.logError} className={s.finish} onClick={complete}><Check size={17}/>{savingLog?"저장 중":active?"완료 취소":"게시했어요 · 완료"}</button>
 </div>}
 </div>
 })}
 </div>
 <div className={s.links}><a href="#daily-report">이번 달 성적표 ↓</a><a href="/admin/consultations">예약 관리 ↗</a><a href="/admin/insights#opportunities">새 키워드 ↗</a></div>
 {declines>0&&<a href="/admin/insights#opportunities">하락한 검색어 {declines}개 · 자세히 보기 ↗</a>}
 {!data.logError&&!!quiet.length&&<aside>최근 7일 완료 기록 없음 · {quiet.map(v=>v.name).join(", ")}<br/>관리자에서 체크한 활동만 집계해요.</aside>}
 <Summary data={data} selected={b} term={choice.term}/>
 {naver&&createPortal(
   <dialog ref={dialog} aria-label="네이버 블로그 작성기" className="fixed inset-0 m-auto h-dvh max-h-dvh w-full max-w-6xl overscroll-contain bg-slate-100 text-slate-900 backdrop:bg-black/60">
     <div className="sticky top-0 z-10 flex items-center justify-between gap-2 bg-slate-900 px-4 py-2 text-sm font-bold text-white">
       <span>네이버 블로그</span>
       <button type="button" className="rounded-xl bg-white px-4 py-3 text-slate-900" onClick={()=>dialog.current?.close()}>오늘 할 일로 돌아가기</button>
     </div>
     <NaverEditor key={JSON.stringify([naver.branch,naver.keyword,naver.topic])} initial={naver}/>
   </dialog>,document.body)}
 </section>
}
