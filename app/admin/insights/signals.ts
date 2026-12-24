import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
export type Discovery={date:string;checked:number;errors:number;ideas:{term:string;rank:number|null;web:number|null;count:number;local:number;topic:string}[]};
export async function discovery():Promise<Record<string,Discovery>>{
 try{
  const file=await fs.readFile(path.join(os.homedir(),"strong-rank","discovery.json"),"utf8");
  const report:Record<string,Discovery>=JSON.parse(file);
  const yesterday=new Date(Date.now()-15*3600000).toISOString().slice(0,10);
  return Object.fromEntries(Object.entries(report).filter(([,v])=>v.date>=yesterday));
 }catch{return {}}
}
type Hit={title:string;link:string;position:number};
export type Signal={
 date:string;end:string;change:number|null;tag?:string;topic?:string;mentions?:number;
 blog:Hit[]|null;cafearticle:Hit[]|null;kin:Hit[]|null;webkr:Hit[]|null
};
export async function readSignals():Promise<Record<string,Signal>>{
 try{
  const file=await fs.readFile(path.join(os.homedir(),"strong-rank","signals.json"),"utf8");
  const data:Record<string,Signal>=JSON.parse(file);
  const yesterday=new Date(Date.now()-15*3600000).toISOString().slice(0,10);
  return Object.fromEntries(Object.entries(data).filter(([,s])=>s.date>=yesterday));
 }catch{return {}}
}