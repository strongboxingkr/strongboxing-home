import {readSignals,discovery} from "./signals";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import Papa from "papaparse";
import { db } from "@/lib/db";
import type { RowDataPacket } from "mysql2";
import Dashboard from "./Dashboard";
import targets from "./branches.json";

export const dynamic = "force-dynamic";
export const metadata = { title: "홍보 성과 관리", robots: { index: false, follow: false } };

export default async function Page() {
  const now = Date.now();
  const today = new Date(now + 32400000).toISOString().slice(0,10);
  const [file, bookings] = await Promise.allSettled([
    fs.readFile(path.join(os.homedir(), "strong-rank", "rank_history.csv"), "utf8"),
    db.query<RowDataPacket[]>(`
      SELECT branch, DATE_FORMAT(DATE_ADD(created_at, INTERVAL 9 HOUR),'%Y-%m-%d') AS day,
        reservation_type, status, JSON_UNQUOTE(JSON_EXTRACT(attribution,'$.utm_source')) AS channel,
        JSON_UNQUOTE(JSON_EXTRACT(attribution,'$.utm_term')) AS keyword, JSON_UNQUOTE(JSON_EXTRACT(attribution,'$.utm_campaign')) AS campaign
      FROM consultations
      WHERE created_at >= UTC_TIMESTAMP() - INTERVAL 91 DAY`)
  ]);
  const rows = file.status === "fulfilled" ? Papa.parse<string[]>(file.value,{skipEmptyLines:true}).data.slice(1) : [];
  const [signals,ideas]=await Promise.all([readSignals(),discovery()]);
  const branches = Object.entries(targets).map(([slug,b])=>{
    const terms = b.terms.map(term=>{
      const history = new Map<string,{date:string,rank:number|null,error:boolean}>();
      for(const [date,name,key,source,value,state] of rows){
        if(name!==b.name || key!==term || source!=="local_api" || !date || date.slice(0,10)>today) continue;
        const rank = state==="ok" && /^[1-5]$/.test(value) ? Number(value) : null;
        history.set(date.slice(0,10),{date,rank,error:!rank && state!=="not_matched"});
      }
      return {term,signal:signals[term],history:Array.from(history.values()).slice(-91)};
    });
    const reservations = bookings.status==="fulfilled" ? bookings.value[0].filter(r=>r.branch===b.name).map(r=>({
      day:String(r.day), trial:r.reservation_type==="일일 체험", registered:r.status==="등록완료",
      canceled:r.status==="취소", missed:r.status==="노쇼",
      term:b.terms.includes(r.keyword) ? String(r.keyword) : "",
      source:["naver_blog","naver_place","instagram","kakao"].includes(r.channel) ? String(r.channel) : r.channel ? "other" : "",
      linked:r.campaign==="local_"+slug && b.terms.includes(r.keyword) && ["naver_blog","naver_place","instagram","kakao"].includes(r.channel)
    })) : [];
    return {slug,name:b.name,terms,reservations,discovery:ideas[slug]};
  });
  return <Dashboard branches={branches} today={today} unavailable={bookings.status==="rejected"} />;
}
