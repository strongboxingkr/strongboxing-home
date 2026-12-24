import {readSignals} from "../insights/signals";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import Papa from "papaparse";
import branches from "../insights/branches.json";

export const dynamic="force-dynamic";
export async function GET(){
  const day=Math.floor((Date.now()+32400000)/86400000);
  const date=(n:number)=>new Date(n*86400000).toISOString().slice(0,10);
  const file=await fs.readFile(path.join(os.homedir(),"strong-rank","rank_history.csv"),"utf8").catch(()=>"");
  const rows=Papa.parse<string[]>(file,{skipEmptyLines:true}).data.slice(1);
  const signals=await readSignals();
  const options=Object.entries(branches).flatMap(([slug,b])=>b.terms.map(term=>{
    const records=new Map<string,number>();
    for(const [stamp,name,key,source,value,state] of rows){
      const d=stamp?.slice(0,10);
      if(name!==b.name||key!==term||source!=="local_api"||!d||d>date(day)||d<date(day-7)) continue;
      if(state==="ok"&&/^[1-5]$/.test(value)) records.set(d,Number(value));
      else if(state==="not_matched") records.set(d,0);
    }
    const [[last,rank]=["",0],[prev,before]=["",0]]=[...records].reverse();
    const reason=before && !rank ? prev+" "+before+"위 → 이번 조회에서 상위 5개에 보이지 않아요."
      : before && rank>before ? prev+" "+before+"위 → "+rank+"위로 내려갔어요."
      : !rank ? "상위 5개 결과에서 지점이 확인되지 않아 노출을 시험해 볼 키워드예요."
      : rank===1 ? "현재 1위인 키워드로 노출을 이어가세요." : "현재 "+rank+"위로, 노출을 더 높여 볼 키워드예요.";
    const base=before && !rank ? 20 : before && rank>before ? 10+rank-before : rank||6;
    const s=signals[term];
    const growth=s?.change??0;
    const gap=s?.webkr?.length===0;
    const score=base+(growth>0?2:0)+(gap?1:0);
    const context=[
      growth>0?"주간 관심도 +"+growth+"%":"",
      gap?"홈페이지 웹문서 상위 20개 미확인":"",
      s?.tag?"카페·지식iN 제목에서 ‘"+s.tag+"’ 관련 표현 "+s.mentions+"건":""
    ].filter(Boolean).join(" · ");
    const dropped=!!before && (!rank||rank>before);
    return {slug,name:b.name,term,last,reason,score,context,topic:s?.topic,dropped};
  }));
  const latest=options.map(x=>x.last||"").sort().at(-1)||"";
  const eligible=options.filter(x=>x.last===latest && latest>=date(day-1));
  const declines=eligible.filter(x=>x.dropped);
  const focus=declines.length?declines:eligible;
  const best=Math.max(...focus.map(x=>x.score));
  const pool=focus.filter(x=>x.score===best);
  const pick=pool[day%pool.length];
  const topics=["처음 가는 날 무엇을 준비하면 좋을까요?","첫 수업은 어떻게 진행될까요?","운동이 처음이라면 체험 전에 확인할 세 가지","처음 방문하는 분을 위한 시설과 운동 공간 소개"];
  return Response.json(pick?{...pick,declines:declines.length,title:pick.term+", "+(pick.topic||topics[day%topics.length])}:null,{headers:{"Cache-Control":"private, no-store"}});
}