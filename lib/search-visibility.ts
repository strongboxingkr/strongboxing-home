export const areas:Record<string,string[]>={
 gaebong:["개봉동","고척동","오류동","구로구"],
 mokdong:["목동","신목동역","목동6단지","오목교","양천구"],
 sinjeong:["신정동","신정네거리","양천구"],
 cheolsan:["철산동","광명시","하안동"],
 yeongdeungpo:["영등포","영등포구","도림동"]
};
const names:Record<string,string>={개봉점:"gaebong",신정점:"sinjeong",목동점:"mokdong",철산점:"cheolsan",영등포점:"yeongdeungpo"};
export function branchKey(name:string){return names[name]}
export const origin="https://strongboxing.kr";
export function postImages(post:{thumbnail?:string;content?:string}){
 const sources=[post.thumbnail,...Array.from(String(post.content||"").matchAll(/<img\b[^>]*?\bsrc=["']([^"']+)["']|!\[[^\]]*\]\(([^)\s]+)/gi),m=>m[1]||m[2])];
 const images=new Set<string>();
 for(const src of sources){
  if(!src)continue;
  try{
   const u=new URL(src.replaceAll("&amp;","&"),origin);
   if(u.origin===origin && !u.username && !u.password && /^\/(uploads|images)\/.+\.(png|jpe?g|webp|gif|avif)$/i.test(u.pathname)){
     u.hash="";u.search="";images.add(u.href);
   }
  }catch{continue}
  if(images.size>=8)break;
 }
 return [...images];
}

type Related={id:number;slug:string;title:string;category:string;branch_name:string};
export function related(post:Related,rows:Related[]){
 const same=rows.filter(r=>r.branch_name===post.branch_name);
 // Keep older entries reachable even as newer articles are published.
 const neighbors=[same.find(r=>r.id<post.id),same.filter(r=>r.id>post.id).at(-1),
   rows.find(r=>r.id<post.id),rows.filter(r=>r.id>post.id).at(-1)];
 const topics=[...(areas[branchKey(post.branch_name)]||[]),"초보","체험","다이어트","겨울방학","키즈","학생","직장인","여성","미트","주말","입문","스파링"].filter(k=>post.title.includes(k));
 const score=(r:Related)=>Number(r.branch_name===post.branch_name)*6+Number(r.category===post.category)*3+topics.filter(k=>r.title.includes(k)).length*2;
 return [...new Set([...neighbors,...rows.sort((a,b)=>score(b)-score(a)||b.id-a.id)])].filter((r):r is Related=>!!r).slice(0,5);
}