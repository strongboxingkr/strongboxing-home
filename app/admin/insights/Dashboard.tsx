"use client";
import Evidence from "./Evidence";
import type {Signal} from "./signals";
import {useState} from "react";
import s from "./report.module.css";

type Reading={date:string;rank:number|null;error:boolean};
type Booking={day:string;trial:boolean;registered:boolean;canceled:boolean;missed:boolean;term:string;source:string;linked:boolean};
type Branch={slug:string;name:string;terms:{term:string;signal?:Signal;history:Reading[]}[];reservations:Booking[]};
const channels:Record<string,string>={naver_blog:"네이버 블로그",naver_place:"네이버 플레이스",instagram:"인스타그램",kakao:"카카오톡"};
const topics:Record<string,string>={gaebong:"복싱과 웨이트를 함께 하는 회원들의 하루",sinjeong:"첫 수업을 앞둔 아이와 부모님이 궁금해하는 것들",mokdong:"방과 후와 퇴근 후, 시간대별 수업 풍경",cheolsan:"토요일과 일요일에 운동하는 회원들의 이야기",yeongdeungpo:"퇴근 후 처음 복싱장을 찾는 분을 위한 체험 안내"};
const label=(v?:Reading)=>!v?"기록 없음":v.error?"조회 오류":v.rank?v.rank+"위":"미확인";
const count=(list:Booking[],key:keyof Booking)=>list.filter(x=>x[key]).length;

export default function Dashboard({branches,today,unavailable}:{branches:Branch[];today:string;unavailable:boolean}){
 const [branch,setBranch]=useState("");
 const [days,setDays]=useState(30);
 const [channel,setChannel]=useState("naver_blog");
 const [copied,setCopied]=useState("");
 const [manual,setManual]=useState("");
 const since=new Date(Date.parse(today)-(days-1)*86400000).toISOString().slice(0,10);
 const visible=branches.filter(b=>!branch||branch===b.slug);
 const all=visible.flatMap(b=>b.reservations).filter(r=>r.day>=since && r.day<=today);
 const active=all.filter(r=>!r.canceled);
 const linked=active.filter(r=>r.linked);
 const n=(num:number)=>unavailable?"—":num;
 const latest=visible.flatMap(b=>b.terms.map(t=>t.history.at(-1)?.date||"")).sort().at(-1);
 async function copy(slug:string,term:string){
   const url="https://strongboxing.kr/"+slug+"?"+new URLSearchParams({utm_source:channel,utm_medium:"social",utm_campaign:"local_"+slug,utm_term:term});
   setManual("");setCopied("");
   try{await navigator.clipboard.writeText(url);setCopied(slug+term+channel)}
   catch{setManual(url)}
 }
 return <main className={s.root}>
 <div className={s.row}><a href="/admin">← 관리자 홈</a><a href="/admin/consultations">예약·상담 관리 ↗</a></div>
 <header><h1>지점별 홍보 성과</h1><p>네이버 지역 검색 · 최근 수집 {latest?.slice(0,16).replace("T"," ")||"대기 중"} KST</p></header>
 {(!latest||latest.slice(0,10)<new Date(Date.parse(today)-86400000).toISOString().slice(0,10))&&<p role="alert">최근 순위 수집을 확인해 주세요. 매일 오전 9시 10분에 갱신됩니다.</p>}
 {unavailable&&<p role="alert">예약 통계를 읽지 못했습니다. 예약 관리에서 확인해 주세요.</p>}
 <div className={s.row}><div className={s.row}>{[{slug:"",name:"전체"},...branches].map(b=><button key={b.slug} aria-pressed={branch===b.slug} onClick={()=>{setBranch(b.slug);setManual("");setCopied("")}}>{b.name}</button>)}</div>
 <select aria-label="조회 기간" value={days} onChange={e=>setDays(+e.target.value)}>{[7,30,90].map(d=><option key={d} value={d}>최근 {d}일</option>)}</select></div>
 <div className={s.stats}>{[["예약 접수",n(active.length)],["홍보 링크 예약",n(linked.length)],["등록 완료",n(count(active,"registered"))],["예약 → 등록",!active.length?"—":(100*count(active,"registered")/active.length).toFixed(1)+"%"]].map(([title,value])=><div key={title}>{title}<strong>{value}</strong></div>)}</div>
 <p>{since} ~ {today} 접수 기준 · 취소 {n(count(all,"canceled"))}건 제외 · 노쇼 {n(count(active,"missed"))}건 포함 · 출처 미확인 {n(active.filter(x=>!x.source).length)}건</p>
 <section><h2>채널별 예약</h2>
 {Object.entries({...channels,other:"기타 태그",unknown:"출처 미확인"}).map(([id,title])=>{
 const list=active.filter(r=>(r.source||"unknown")===id);
 if(!list.length)return null;
 return <div className={s.line} key={id}><b>{title}</b><span>상담 {list.length-count(list,"trial")} · 체험 {count(list,"trial")} · 등록 {count(list,"registered")}</span></div>})}
 {!active.length&&<p>{unavailable?"집계 불가":"이 기간에 접수된 예약이 없습니다."}</p>}
 <p>등록은 예약 관리에서 ‘등록완료’로 표시한 건입니다. 채널은 예약할 때 남은 유입 태그로 구분합니다.</p></section>
 <section><div className={s.row}><h2>키워드별 홍보 링크</h2><select aria-label="홍보 채널" value={channel} onChange={e=>{setChannel(e.target.value);setCopied("");setManual("")}}>{Object.entries(channels).map(([k,v])=><option value={k} key={k}>{v}</option>)}</select></div>
 <p>올릴 채널을 선택하고 아래에서 링크를 복사해 게시글에 넣으세요. 선택한 채널은 새 링크에만 적용됩니다.</p>
 <p>순위는 네이버 지역 검색 API의 최대 5개 결과 기준입니다. 미확인은 반환 결과에서 지점을 찾지 못했다는 뜻입니다. 실제 플레이스 순위와 다를 수 있습니다.</p>
 <p>링크 예약은 해당 키워드로 만든 링크의 태그가 접수 시점까지 남은 건입니다. 실제 검색어와 방문 수는 알 수 없습니다.</p>
 </section>
 {visible.map(b=>{
 const bookings=active.filter(r=>b.reservations.includes(r));
 const rows=b.terms.map(t=>{
 const history=t.history.filter(h=>h.date.slice(0,10)>=since);
 const last=history.at(-1),prev=history.at(-2);
 const diff=prev?.rank&&last?.rank?prev.rank-last.rank:null;
 const results=bookings.filter(r=>r.linked&&r.term===t.term);
 return {...t,history,last,diff,results};
 });
 const pick=rows.filter(t=>t.last&&!t.last.error&&t.last.date.slice(0,10)===latest?.slice(0,10)).sort((a,b)=>(b.last?.rank??6)-(a.last?.rank??6)||b.results.length-a.results.length)[0];
 return <section key={b.slug}>
 <div className={s.row}><h2>{b.name}</h2><b>상담 {n(bookings.length-count(bookings,"trial"))} · 체험 {n(count(bookings,"trial"))} · 등록 {n(count(bookings,"registered"))}</b></div>
 {pick&&<div className={s.idea}><strong>{pick.term}</strong> · {pick.last?.rank===null?"상호·주소 확인 후 노출 테스트":pick.last?.rank===1?"상위 노출 유지":"지점 내 낮은 순위부터 보강"}<div>추천 주제　{pick.signal?.topic||topics[b.slug]}</div></div>}
 {rows.map(({term,signal,history,last,diff,results})=><div className={s.item} key={term}>
 <div><b>{term}</b><p>링크 예약 {n(results.length)} · 등록 {n(count(results,"registered"))}</p></div>
 <div><strong>{label(last)}</strong> <small>{diff===null?"":diff===0?"유지":diff>0?"▲"+diff:"▼"+(-diff)}</small>
 <details><summary>기록 {history.length}일</summary>{history.slice().reverse().map(v=><p key={v.date}>{v.date.slice(0,10)}　{label(v)}</p>)}</details></div>
 <button onClick={()=>copy(b.slug,term)}>{copied===b.slug+term+channel?"복사 완료":"링크 복사"}</button>
 {manual.includes("/"+b.slug+"?")&&manual.endsWith(new URLSearchParams({utm_term:term}).toString())&&<input className={s.full} readOnly aria-label="직접 복사" value={manual} onFocus={e=>e.target.select()}/>}
 <div className={s.full}><Evidence data={signal}/></div>
 </div>)}
 <p>순위 변화는 기간 내 직전 수집일과 비교합니다. 추천은 최신 수집 결과를 기준으로 하며 검색량 예측이 아닙니다.</p>
 </section>})}
 <div className={s.row}><a href="/admin/naver-planner">블로그 기획 →</a><a href="/admin/marketing">홍보 자료 →</a><a href="/admin/naver-reviews">리뷰 관리 →</a></div>
 </main>
}
