"use client";
import {useEffect,useState} from "react";
import Papa from "papaparse";
type Status={state:string;stats?:{start:string;end:string;days:number;clicks:number;impressions:number}};
async function parseReport(file:File){
  if(file.size>5000000)throw Error();
  const grids:string[][][]=[];
  if(file.name.toLowerCase().endsWith(".xlsx")){
    const x=await import("xlsx");
    const workbook=x.read(await file.arrayBuffer(),{type:"array",sheetRows:550,cellDates:true,dateNF:"yyyy-mm-dd"});
    for(const n of workbook.SheetNames)grids.push(x.utils.sheet_to_json<string[]>(workbook.Sheets[n],{header:1,raw:false,dateNF:"yyyy-mm-dd",defval:""}));
  }else grids.push(Papa.parse<string[]>(await file.text(),{skipEmptyLines:true}).data);
  for(const [headers,...lines] of grids){
    if(!headers)continue;
    const field=(re:RegExp)=>headers.findIndex(v=>re.test(String(v).replace(/\s/g,"")));
    const d=field(/^(날짜|일자|date)$/i),c=field(/^(클릭(수)?|clicks)$/i),i=field(/^(노출(수)?|impressions)$/i);
    if(Math.min(d,c,i)<0)continue;
    const number=(v:string)=>/^[0-9,]+$/.test(v.trim())?Number(v.replaceAll(",","")):NaN;
    const rows=lines.filter(r=>r[d]).map(r=>{
      const date=String(r[d]).replace(/\s/g,"").replace(/\.$/,"").split(/[./-]/);
      if(date[2]?.length===2&&date[0]?.length<3&&Number(date[2])>=20)date[2]="20"+date[2];
      if(date[2]?.length===4)date.unshift(date.pop()!);
      if(date[0]?.length!==4)throw Error();
      return {day:date.map(n=>n.padStart(2,"0")).join("-"),clicks:number(r[c]),impressions:number(r[i])};
    }).sort((a,b)=>a.day.localeCompare(b.day)).slice(-28);
    if(rows.length&&rows.every(r=>Number.isFinite(r.clicks)&&Number.isFinite(r.impressions)))return rows;
  }
  throw Error();
}
export default function GooglePanel(){
 const [info,setInfo]=useState<Status>();
 const [msg,setMsg]=useState("");
 const url="/admin/today/google";
 async function load(){
   try{const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw Error();setInfo(await r.json())}
   catch{setInfo({state:"error"})}
 }
 useEffect(()=>{void load()},[]);
 async function upload(file:File){
   setMsg("파일을 확인하고 있어요…");
   try{
     const rows=await parseReport(file);
     if(!confirm("strongboxing.kr의 필터 없는 웹 검색 실적인가요? 가장 최근 "+rows.length+"일의 클릭·노출 수로 이전에 올린 자료를 교체합니다.")){setMsg("");return}
     const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(rows)});
     if(!r.ok)throw Error();
     await load();setMsg("실적을 저장했어요.");
   }catch{setMsg("저장하지 못했어요. 날짜·클릭수·노출수가 있는 5MB 이하의 엑셀이나 차트 CSV를 선택하세요.")}
 }
 const s=info?.stats,live=info?.state==="connected";
 return <details><summary>구글 검색 실적 · {live?"자동 연결":s?"파일 자료":info?"연결 필요":"확인 중"}</summary>
 {s&&<><b>클릭 {s.clicks.toLocaleString()}건 · 노출 {s.impressions.toLocaleString()}회</b>
 <p>{s.start} ~ {s.end} 중 {s.days}일 · 클릭률 {s.impressions?(100*s.clicks/s.impressions).toFixed(2)+"%":"—"} · 사이트 전체</p></>}
 {live?<p>구글의 최근 확정 자료를 최대 28일간 보여 줍니다. 최근 3일은 제외해요.</p>:<>
 <p>{info?.state==="error"?"자동 조회 실패. 연결 권한을 확인해 주세요.":"자동 조회에는 Search Console 읽기 권한이 필요해요."}</p>
 <p><a target="_blank" rel="noreferrer" href="https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Astrongboxing.kr">구글 실적 열기 ↗</a> → 웹 검색에서 필터를 해제하고 ‘내보내기 → Excel’을 선택하세요. 날짜별 클릭과 노출만 저장해요.</p>
 <label>실적 파일 가져오기<input type="file" accept=".xlsx,.csv" onChange={e=>{const f=e.target.files?.[0];e.target.value="";if(f)void upload(f)}}/></label><p role="status">{msg}</p></>}
 </details>
}
