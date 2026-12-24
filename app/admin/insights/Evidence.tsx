import type {Signal} from "./signals";
export default function Evidence({data:d}:{data?:Signal}){
 if(!d)return <p>최근 네이버 분석 자료가 없습니다.</p>;
 const groups=[["blog","다른 블로그 글"],["cafearticle","카페 글"],["kin","지식iN 질문"],["webkr","홈페이지 웹문서"]] as const;
 return <details className="mt-2 rounded-xl bg-slate-50 px-3">
 <summary>검색 관심도 {d.change===null?"비교 자료 부족":(d.change>0?"+":"")+d.change+"%"} · 홈페이지 {d.webkr===null?"조회 오류":d.webkr.length?d.webkr[0].position+"번째":"미확인"} ▾</summary>
 <div className="pb-3">
 <p>{d.date} 수집 · {d.end} 종료 주의 검색 관심도를 전주와 비교합니다. 위 기간 선택과 별개입니다.</p>
 {d.tag&&<p><b>글감 후보 · {d.tag}</b> 관련 표현이 카페·지식iN 제목 {d.mentions}건에 있어요. {d.topic}</p>}
 <p>각 검색 결과 최대 20개에서 제목과 주소로 선별했습니다. 블로그는 제목에 스트롱복싱이 들어간 글을 제외합니다. 지역이나 작성자가 다를 수 있습니다. 홈페이지 순서는 웹문서 API 기준입니다.</p>
 {groups.map(([key,label])=>{
 const items=d[key];
 return <details key={key}><summary>{label} · {items===null?"조회 오류":items.length+"건"}</summary>
 {items?.map((item,i)=><a className="block py-2 text-sm break-all" key={i} href={item.link} target="_blank" rel="noreferrer">{item.position}. {item.title} ↗</a>)}
 </details>
 })}
 </div></details>
}