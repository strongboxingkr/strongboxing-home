import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import {db} from "@/lib/db";
import type {RowDataPacket} from "mysql2";
import {getStats} from "../insights/stats";
import targets from "../insights/branches.json";
import {suggest, dayAt, steps, topicCount, copyFor, type Article, type Result, type Done} from "./plan";

export const dynamic="force-dynamic";
const home=path.join(os.homedir(),"strong-rank");
const dir=path.join(home,"activity");
const date=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
const respond=(data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"private, no-store"}});
const key=(d:Done)=>[d.day,d.slug,d.channel].join("_")+".json";
const known=(d:Done)=>Object.hasOwn(targets,d.slug)&&steps.includes(d.channel)
  && targets[d.slug as keyof typeof targets].terms.includes(d.term)
  && Number.isInteger(d.topic)&&d.topic>=0&&d.topic<topicCount;
async function readLog(today:string){
  await fs.mkdir(dir,{recursive:true,mode:0o700});
  const files=(await fs.readdir(dir)).filter(n=>/^\d{4}-\d{2}-\d{2}_\w+\.json$/.test(n)&&n.slice(0,10)>=dayAt(today,-31)&&n.slice(0,10)<=today);
  const values=await Promise.all(files.map(async f=>{
    try{return JSON.parse(await fs.readFile(path.join(dir,f),"utf8")) as Done}
    catch(e){if((e as NodeJS.ErrnoException).code!=="ENOENT")throw e}
  }));
  return values.filter((d):d is Done=>!!d && known(d));
}
type Snapshot=Record<string,Result[]>;
async function competitors(today:string){
  async function read(day:string):Promise<Snapshot>{
    try{return JSON.parse(await fs.readFile(path.join(home,"peers",day+".json"),"utf8"))}
    catch{return {}}
  }
  const [now,prev,week,lastWeek]=await Promise.all([0,-1,-7,-8].map(n=>read(dayAt(today,n))));
  const pairs=Object.values(targets).flatMap(b=>b.terms).map(t=>{
    const current=now[t]??prev[t],then=now[t]?week[t]:lastWeek[t];
    const rows=current?.map(r=>({name:r.name,rank:r.rank,before:then?.find(v=>v.key===r.key)?.rank}));
    return [t,{rows,day:current?dayAt(today,now[t]?0:-1):null,compared:!!then,
      gone:current&&then?.filter(r=>!current.some(v=>v.key===r.key)).map(v=>v.name)}] as const;
  });
  return Object.fromEntries(pairs);
}
async function report(){
  const {branches,today,unavailable}=await getStats();
  const [log,articles,peers,naver]=await Promise.all([
    readLog(today).catch(()=>null),
    db.query<(RowDataPacket & Article)[]>(`SELECT branch_name,title,DATE_FORMAT(DATE_ADD(created_at, INTERVAL 9 HOUR),'%Y-%m-%d') AS day
      FROM homepage_posts WHERE created_at>=UTC_TIMESTAMP()-INTERVAL 32 DAY`).then(([rows])=>rows).catch(()=>null),
    competitors(today),
    db.query<(RowDataPacket & {branch_name:string;title:string})[]>(`SELECT branch_name,title FROM naver_blog_posts
      WHERE created_at>=TIMESTAMP(?) - INTERVAL 9 HOUR AND created_at<TIMESTAMP(?) + INTERVAL 15 HOUR
      ORDER BY created_at DESC`,[today,today]).then(([rows])=>rows).catch(()=>null)
  ]);
  const savedToday=[
    ...(articles??[]).filter(a=>a.day===today).map(({branch_name,title})=>({branch_name,title,channel:"home"})),
    ...(naver??[]).map(({branch_name,title})=>({branch_name,title,channel:"naver_blog"})),
  ];
  const done=log??[];
  const items=branches.map(b=>suggest(b,today,done,articles??[]));
  const weekday=(new Date(today).getUTCDay()+6)%7;
  const order=items.slice().sort((a,b)=>b.priority-a.priority);
  const active=items.find(b=>{const n=done.filter(d=>d.day===today&&d.slug===b.slug).length;return n>0&&n<steps.length});
  const picked=active??items[weekday]??order[0];
  return {today,weekday,savedToday,pick:picked.slug,branches:items,done:done.filter(d=>d.day===today),unavailable,logError:!log,postError:!articles,peers};
}
export type Report=Awaited<ReturnType<typeof report>>;
export async function GET(){
  try{return respond(await report())}catch{return respond({error:"오늘 자료를 열 수 없어요."},503)}
}

export async function POST(request:Request){
  if(request.headers.get("content-type")?.split(";")[0]!=="application/json"||request.headers.get("sec-fetch-site")==="cross-site")return respond({},403);
  try{
    const body=await request.json();
    if(!body||typeof body.done!=="boolean"||!known(body)||body.day!==date())return respond({},400);
    const {day,slug,term,topic,channel}=body as Done;
    const title=copyFor(slug,targets[slug as keyof typeof targets].name,term,topic,channel).title;
    const task={day,slug,term,topic,channel,title};
    await fs.mkdir(dir,{recursive:true,mode:0o700});
    const file=path.join(dir,key(task));
    const lock=path.join(dir,day+"_"+slug+".lock");
    try{await fs.mkdir(lock)}catch{return respond({},409)}
    try{
      const entries=(await readLog(day)).filter(d=>d.day===day&&d.slug===slug);
      if(entries.some(d=>d.term!==term||d.topic!==topic))return respond({},409);
      if(body.done){
        const temp=file+"."+randomUUID();
        await fs.writeFile(temp,JSON.stringify(task),{mode:0o600});
        await fs.rename(temp,file);
      }else await fs.rm(file,{force:true});
      return respond({ok:true});
    }finally{await fs.rmdir(lock)}
  }catch{return respond({},503)}
}
