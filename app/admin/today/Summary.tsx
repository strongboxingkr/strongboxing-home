import type {Report} from "./route";
import GooglePanel from "./GooglePanel";
import s from "./day.module.css";
import {dayAt} from "./plan";

export default function Summary({data,selected:b,term}:{data:Report;selected:Report["branches"][number];term:string}){
 const peers=data.peers[term];
 const winner=data.branches.flatMap(row=>row.winners.map(w=>({...w,name:row.name}))).sort((a,z)=>z.n-a.n);
 const best=winner.filter(w=>w.n===winner[0].n);
 const {monthly:m}=b;
 const number=(value:number)=>data.unavailable?"—":value;
 return <div className={s.report} id="daily-report">
 <div className={s.top}><strong>{Number(data.today.slice(5,7))}월 성적표 · {b.name}</strong><a href="/admin/insights">상세 보기 ↗</a></div>
 <div className={s.counts}>{[["홍보 완료",data.logError?"—":m.tasks],["전체 예약",number(m.booked)],["링크 예약",number(m.linked)],["등록 완료",number(m.joined)]].map(([k,v])=><div key={k}>{k}<b>{v}</b></div>)}</div>
 <p>이달 홈페이지 접수 중 취소 제외 · 등록률 {data.unavailable||!m.booked?"—":Math.round(100*m.joined/m.booked)+"%"} · 링크 예약도 전체에 포함돼요.</p>
 <details id="daily-winners"><summary>등록으로 이어진 키워드</summary>
 {data.unavailable?<p>예약 통계를 불러올 수 없어요.</p>:<>
 <b>{best.length?"전 지점 최다 · "+best.map(w=>w.name+" "+w.term+" "+w.n+"건").join(" / "):"이달 홍보 링크로 확인된 등록이 아직 없어요."}</b>
 {b.winners.map(w=><p key={w.term}>{b.name} · {w.term} · {w.n}건</p>)}
 <p>예약 당시 홍보 링크 정보가 남은 건 중 예약 관리에서 ‘등록완료’로 표시한 숫자예요. 실제 검색어는 알 수 없어요.</p></>}
 </details>
 <details><summary>지난주와 순위 비교 · {b.name}</summary>
 <div className={s.line}><span>지역 검색어</span><span>7일 전</span><span>최근</span></div>
 {b.choices.map(c=><div className={s.line} key={c.term}><span>{c.term}</span><span>{c.before}</span><b className={c.drop?s.red:""}>{c.local}</b></div>)}
 <p>네이버 지역 검색 API 결과 최대 5개 기준이에요. 같은 요일의 기록이 쌓이면 비교해요. 실제 플레이스 순위와 다를 수 있어요.</p>
 </details>
 <details><summary>다른 업체 노출 변화 · {term}</summary>
 {peers?.day?<><p>{peers.day} · {peers.compared?dayAt(peers.day,-7)+"와 비교":"7일 전 자료가 없어 비교 대기 중"}</p>
 {peers.rows?.map(r=><div className={s.peer} key={r.rank}><strong>{r.rank}위　{r.name}</strong><span>{!peers.compared?"":!r.before?"새로 진입":r.before===r.rank?"유지":r.before+"위 → "+r.rank+"위"}</span></div>)}
 {!peers.rows?.length&&<p>다른 업체가 확인되지 않았어요.</p>}
 {peers.gone?.length?<p>이번 상위 5개에서 빠짐 · {peers.gone.join(", ")}</p>:null}
 <p>네이버 지역 검색 최대 5개에서 스트롱복싱을 제외하고 상호로 비교해요. 동명 업체나 이름 변경 시 차이가 생길 수 있어요.</p></>:<p>최근 업체 자료가 없어요.</p>}
 </details>
 <GooglePanel/>
 </div>
}
