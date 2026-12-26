"use client";
import {writingQuery, type Selection} from "./today/writing";
import {useEffect,useState,useRef} from "react";
import {ArrowUpRight,Check,Copy,PenLine,ChevronRight,RefreshCw} from "lucide-react";
import {steps,channels,copyFor,type Channel} from "./today/plan";
import type {Report} from "./today/route";
import Summary from "./today/Summary";
import s from "./today/day.module.css";

export default function Today({initial}:{initial?:Selection}){
 const [data,setData]=useState<Report>();
 const [slug,select]=useState(initial?.slug??"");
 const [term,choose]=useState(initial?.term??"");
 const [topic,change]=useState<number|undefined>(initial?.topic);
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
 const saving=savingLog;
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
 const b=branches.find(x=>x.slug===(slug||data.pick))??branches[0];
 const checked=done.filter(d=>d.slug===b.slug);
 const pinned=checked[0];
 const choice=b.choices.find(x=>x.term===(pinned?.term||term||b.first))??b.choices[0];
 const id=pinned?.topic??topic??choice.topic;
 const info=copyFor(b.slug,b.name,choice.term,id,channel??"home");
 const query=writingQuery({slug:b.slug,term:choice.term,topic:id});
 const draftKey=[today,b.slug,choice.term,id].join("|")+"|";
 const active=channel?checked.some(x=>x.channel===channel):false;
 const quiet=branches.filter(x=>x.quiet&&!done.some(d=>d.slug===x.slug));
 const declines=branches.flatMap(x=>x.choices.filter(t=>t.drop||t.dailyDrop)).length;
 const reset=()=>{open(undefined);change(undefined);tell("");cycle(0);setManual("");setDraft("")};
 function pickBranch(value:string){select(value);choose("");reset()}
 async function copy(value:string,label:string){
   try{await navigator.clipboard.writeText(value);tell(label+" 복사 완료");setManual("")}
   catch{setManual(value);tell("아래 내용을 길게 눌러 복사하세요.")}
 }
 function begin(key:Channel){
   select(b.slug);choose(choice.term);change(id);setManual("");tell("");open(channel===key?undefined:key);
   const content=copyFor(b.slug,b.name,choice.term,id,key);
   setSource(key);
   setDraft(edits.current.get(draftKey+key)??content.text);
 }
 async function complete(key:Channel){
   if(pending.current)return;
   const marked=checked.some(row=>row.channel===key);
   pending.current=true;lock(true);
   try{
     const r=await fetch("/admin/today",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({day:today,slug:b.slug,term:choice.term,topic:id,channel:key,done:!marked})});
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

 <p>{choice.asOf?("네이버 지역 검색 "+(choice.local==="미확인"?"상위 5개 미확인":choice.local)+(choice.drop?" · 지난주보다 하락":choice.dailyDrop?" · 직전보다 하락":"")):"최근 지역 검색 자료가 없어요."} {choice.web&&choice.link?.startsWith("https://strongboxing.kr/")&&<> · <a className={s.hit} href={choice.link} rel="noreferrer" target="_blank">홈페이지 {choice.web}번째 ↗</a></>}</p>
 <div className={s.tools}>
 <select aria-label="검색어 선택" disabled={!!pinned||saving} value={choice.term} onChange={e=>{select(b.slug);choose(e.target.value);reset()}}>{b.choices.map(t=><option key={t.term}>{t.term}</option>)}</select>
 {!pinned&&choice.alternatives.length>1&&<button type="button" disabled={saving} onClick={()=>{const i=(version+1)%choice.alternatives.length;reset();cycle(i);change(choice.alternatives[i])}}><RefreshCw size={14}/> 다른 주제</button>}
 </div>
 {pinned&&<p>완료한 일이 있어 오늘은 이 주제로 이어가요.</p>}
 </div>
 {(choice.repeated||choice.similar||data.postError||choice.recentUse)&&<aside>{data.postError?"기존 글을 확인하지 못했어요.":choice.repeated?"최근 주제를 모두 다뤘어요. 새 사례로 바꿔 주세요.":choice.similar?"최근 비슷한 글 · "+choice.similar:"최근 14일 안에 홍보한 검색어예요."}</aside>}
 <div className={s.writers}>
 {(["home","naver_blog"] as const).map(key=>{
   const web=key==="home";
   const marked=checked.some(row=>row.channel===key);
   const href=(web?"/admin/home-blog":"/admin/naver-blog")+"?"+query;
   const title=copyFor(b.slug,b.name,choice.term,id,key).title;
   return <div key={key} className={s.writer}>
     <a href={href} aria-label={channels[key]+" 글쓰기"} className={web?s.site:s.naver}>
       <span><PenLine size={17}/>{channels[key]} 글쓰기<ChevronRight size={19}/></span>
       <small>{web?"이용 안내 · 홈페이지에 게시":"수업 이야기 · 복사해서 네이버에 게시"}</small>
     </a>
     <div className={s.subject}>{title}</div>
     <button type="button" disabled={saving||data.logError} aria-pressed={marked}
       aria-label={channels[key]+" 게시 완료"} onClick={()=>void complete(key)}>
       <span>{marked&&<Check size={14}/>}</span>{marked?"게시 완료 · 취소":"게시했어요"}
     </button>
   </div>
 })}
 </div>
 {data.logError&&<aside>완료 기록을 열 수 없어 체크를 잠시 중지했어요.</aside>}
 {data.savedToday?.length>0&&<section className={s.written}>
   <strong>오늘 저장한 글</strong>
   {data.savedToday.map((post,i)=><div key={i}>
     <b>{post.channel==="home"?"홈페이지":"네이버 초안"} · {post.branch_name}</b>
     <div>{post.title}</div>
   </div>)}
 </section>}
 <p>이미 올린 글은 다시 쓰지 않고 해당 지점에서 ‘게시했어요’만 체크하세요.</p>
 <div className={s.tasks}>
 {steps.filter(key=>key==="instagram"||key==="naver_place").map((key,i)=>{
 const ok=checked.some(t=>t.channel===key);
 return <div key={key}>
 <button type="button" className={s.task} aria-expanded={channel===key} disabled={saving} onClick={()=>begin(key)}>
 <span className={ok?s.yes:""}>{ok?<Check size={16}/>:i+3}</span>
 <strong>{channels[key]} {key==="instagram"?"문구 만들기":"만들기"}</strong>
 {ok&&<small>완료</small>}<ChevronRight size={18}/></button>
 {key===channel&&<div className={s.editor}>
 {key==="instagram"&&<p>영상 아이디어 · {info.shot}</p>}
 <textarea aria-label="홍보 문구" rows={7} value={draft} onChange={e=>{edits.current.set(draftKey+key,e.target.value);setDraft(e.target.value);tell("");setManual("")}}/>
 <button type="button" className={s.main} disabled={!draft.trim()} onClick={()=>copy(draft,"문구")}><Copy size={16}/> 문구 복사</button>
 <div className={s.tools}>
 <select aria-label="홍보 채널" value={source} onChange={e=>{setSource(e.target.value);tell("");setManual("")}}>
 <option value="naver_blog">네이버 블로그</option><option value="naver_place">네이버 플레이스</option><option value="instagram">인스타그램</option><option value="kakao">카카오톡</option>
 </select>
 <button type="button" onClick={()=>copy(link,"링크")}>홍보 링크 복사</button>
 </div>
 {manual&&<textarea aria-label="직접 복사" readOnly value={manual} onFocus={e=>e.target.select()}/>}
 <b role="status">{message}</b>
 <p>{source==="instagram"?"링크를 프로필에 넣고 문구를 확인하세요.":"링크를 게시글 끝이나 예약 안내에 붙여 주세요."}</p>
 <button type="button" disabled={saving||data.logError} className={s.finish} onClick={()=>void complete(key)}><Check size={17}/>{savingLog?"저장 중":active?"완료 취소":"게시했어요 · 완료"}</button>
 </div>}
 </div>
 })}
 </div>
 <div className={s.links}><a href="#daily-report">이번 달 성적표 ↓</a><a href="/admin/consultations">예약 관리 ↗</a><a href="/admin/insights#opportunities">새 키워드 ↗</a></div>
 {declines>0&&<a href="/admin/insights#opportunities">하락한 검색어 {declines}개 · 자세히 보기 ↗</a>}
 {!data.logError&&!!quiet.length&&<aside>최근 7일 완료 기록 없음 · {quiet.map(v=>v.name).join(", ")}<br/>관리자에서 체크한 활동만 집계해요.</aside>}
 <Summary data={data} selected={b} term={choice.term}/>
 </section>
}
