import {createSign} from "node:crypto";
import {readFile,writeFile,rename} from "node:fs/promises";
import {homedir} from "node:os";
import {join} from "node:path";
import {dayAt} from "../plan";

export const dynamic="force-dynamic";
const config=join(homedir(),".config/strong-rank/search-console.json");
const saved=join(homedir(),"strong-rank/gsc-import.json");
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
type Row={day:string; clicks:number; impressions:number};
const valid=(r:Row)=>r&&/^20\d\d-\d\d-\d\d$/.test(r.day)&&Number.isFinite(Date.parse(r.day))&&dayAt(r.day,0)===r.day&&r.day<=new Date().toISOString().slice(0,10)&&[r.clicks,r.impressions].every(x=>Number.isSafeInteger(x)&&x>=0&&x<1e10);
function summarize(rows:Row[]){
  const sorted=rows.slice().sort((a,b)=>a.day.localeCompare(b.day)).slice(-28);
  if(!sorted.length)return null;
  return {start:sorted[0].day,end:sorted.at(-1)?.day,days:sorted.length,
    clicks:sorted.reduce((n,r)=>n+r.clicks,0),impressions:sorted.reduce((n,r)=>n+r.impressions,0)};
}
async function google(email:string,secret:string){
  const now=Math.floor(Date.now()/1000);
  const tokenUrl="https://oauth2.googleapis.com/token";
  const encode=(v:object)=>Buffer.from(JSON.stringify(v)).toString("base64url");
  const jwt=encode({alg:"RS256",typ:"JWT"})+"."+encode({iss:email,scope:"https://www.googleapis.com/auth/webmasters.readonly",aud:tokenUrl,iat:now,exp:now+3600});
  const signature=createSign("RSA-SHA256").update(jwt).sign(secret,"base64url");
  const res=await fetch(tokenUrl,{method:"POST",cache:"no-store",signal:AbortSignal.timeout(6000),body:new URLSearchParams({grant_type:"urn:ietf:params:oauth:grant-type:jwt-bearer",assertion:jwt+"."+signature})});
  if(!res.ok)throw Error("token");
  const {access_token}=await res.json();
  const endDate=dayAt(new Date().toISOString().slice(0,10),-3);
  const response=await fetch("https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Astrongboxing.kr/searchAnalytics/query",{
    method:"POST",cache:"no-store",signal:AbortSignal.timeout(7000),
    headers:{Authorization:"Bearer "+access_token,"Content-Type":"application/json"},
    body:JSON.stringify({startDate:dayAt(endDate,-27),endDate,dimensions:["date"],type:"web",dataState:"final"})
  });
  if(!response.ok)throw Error("search");
  const data=await response.json();
  return summarize((data.rows??[]).map((r:{keys:string[];clicks:number;impressions:number})=>({day:r.keys[0],clicks:r.clicks,impressions:r.impressions})).filter(valid));
}
let cache:{until:number;stats:ReturnType<typeof summarize>}|undefined;
export async function GET(){
  let state="missing";
  try{
    if(cache&&cache.until>Date.now())return reply({state:"connected",stats:cache.stats});
    const info=JSON.parse(await readFile(config,"utf8"));
    const stats=await google(info.client_email,info.private_key);
    cache={until:Date.now()+3600000,stats};
    return reply({state:"connected",stats});
  }catch(e){if((e as NodeJS.ErrnoException).code!=="ENOENT")state="error"}
  const stats=await readFile(saved,"utf8").then(v=>summarize(JSON.parse(v).filter(valid))).catch(()=>null);
  return reply({state,stats});
}
export async function POST(request:Request){
  if(request.headers.get("content-type")!=="application/json"||request.headers.get("sec-fetch-site")==="cross-site")return reply({},403);
  try{
    const rows=await request.json();
    if(!Array.isArray(rows)||!rows.length||rows.length>28||!rows.every(valid)||new Set(rows.map(r=>r.day)).size!==rows.length)return reply({},400);
    const temp=saved+"."+crypto.randomUUID();
    await writeFile(temp,JSON.stringify(rows.map(({day,clicks,impressions})=>({day,clicks,impressions}))),{mode:0o600});
    await rename(temp,saved);
    return reply({ok:true});
  }catch{return reply({},400)}
}
