import type { getStats } from "../insights/stats";

type Branch = Awaited<ReturnType<typeof getStats>>["branches"][number];
type Term = Branch["terms"][number];
export const channels = { home:"홈페이지", naver_blog:"네이버 블로그", naver_place:"플레이스 소식", instagram:"인스타 릴스" };
export type Channel = keyof typeof channels;
export const steps = Object.keys(channels) as Channel[];
export type Done = {day:string; slug:string; channel:Channel; term:string; topic:number; title:string};
export type Article = {branch_name:string; title:string; day:string};
export type Result = {name:string; rank:number; key:string};
export const dayAt = (date:string,offset:number) => new Date(Date.parse(date)+86400000*offset).toISOString().slice(0,10);
const topics = [
  ["처음 방문하면 어디부터 둘러볼까요?", "처음 문을 열고 들어서면 낯선 공간부터 눈에 들어오죠. 운동할 곳과 준비할 곳을 미리 둘러보면 첫날이 한결 편해져요.", "입구부터 운동 공간까지 한 바퀴", "시설|공간|둘러|방문"],
  ["첫 수업 전 챙길 준비물", "첫날부터 모든 장비를 구입해야 할까요? 편하게 움직일 옷과 물을 챙기고, 장갑이나 실내 운동화는 방문 전에 지점에 확인해 주세요.", "운동 가방에 챙기는 것들", "장비|장갑|준비물|가방"],
  ["내 생활에 맞는 운동 시간 고르기", "운동할 시간을 고를 땐 오가는 시간도 함께 생각해 보세요. 평소 출발할 수 있는 시간과 집에 돌아가야 하는 시간을 알려주시면 상담이 더 쉬워요.", "내가 운동하기 좋은 시간은?", "시간|퇴근|방과"],
  ["첫 상담에서 꼭 물어볼 세 가지", "처음 상담할 때는 어떤 운동을 해 왔는지, 일주일에 며칠 올 수 있는지, 운동으로 무엇을 바꾸고 싶은지 이야기해 주세요.", "첫 상담에 가져갈 질문 세 개", "상담|질문"],
  ["운동이 처음이어도 괜찮을까요?", "줄넘기나 샌드백이 낯설어도 괜찮아요. 체험할 때는 잘하는지보다 설명이 이해되는지, 내 속도로 따라갈 수 있는지 살펴보세요.", "처음 만나는 샌드백과 글러브", "초보|처음이|입문"],
  ["아이와 첫 체험 후 나눌 이야기", "수업이 끝나면 아이에게 가장 재미있던 순간과 조금 어려웠던 순간을 하나씩 물어보세요. 다음에도 해 보고 싶은 운동을 고르는 좋은 힌트가 돼요.", "아이가 다시 해 보고 싶은 운동은?", "아이|어린이|초등|키즈"],
  ["체험하는 날 살펴볼 운동 분위기", "사진으로는 알기 어려운 게 수업 분위기예요. 직접 운동해 보면서 질문하기 편한지, 쉬는 시간은 어떻게 갖는지 살펴보세요.", "수업 전후 체육관의 분위기", "분위기|체험하는"],
  ["꾸준히 다닐 수 있는 거리일까요?", "운동 가는 길이 편하면 바쁜 날에도 발걸음이 가벼워요. 집이나 학교, 직장에서 출발하는 시간에 맞춰 지점 위치를 확인해 보세요.", "체육관까지 오는 길", "거리일|오는 길|위치|찾아오"],
] as const;
export const topicCount=topics.length;

// Pair each visit guide with a different, photographable story.
const stories = [
  "링 옆에서 만나는 첫 미트 수업",
  "글러브를 끼기 전 손에 감는 붕대 이야기",
  "줄넘기부터 샌드백까지, 한 번의 운동 풍경",
  "코치와 마주 보고 첫 스텝을 맞추는 순간",
  "거울 앞에서 기본 자세를 잡아 보는 시간",
  "아이들이 미트에 한 번씩 도전하는 모습",
  "샌드백 앞에서 내 리듬을 찾는 과정",
  "체육관 문을 열면 가장 먼저 보이는 풍경",
] as const satisfies {length: typeof topicCount};

export function copyFor(slug:string,name:string,term:string,id:number,channel:Channel){
  const [title,body,shot]=topics[id];
  const brand="스트롱복싱 "+name;
  const link="https://strongboxing.kr/"+slug+"?"+new URLSearchParams({utm_source:channel,utm_medium:"social",utm_campaign:"local_"+slug,utm_term:term});
  const action="체험이나 방문 상담은 아래에서 예약해 주세요.";
  const heading=term+", "+(channel==="naver_blog"?stories[id]:title);
  const draft={
    home:heading,
    naver_blog:heading+"\n\n안녕하세요. "+brand+"입니다.\n"+term+"을 알아보는 분들께 오늘은 ‘"+shot+"’ 이야기를 전해요.\n\n"+body+"\n\n"+action,
    naver_place:"["+brand+"] "+title+"\n\n"+body+"\n\n"+name+" 방문을 원하시면 편한 날짜에 상담을 신청해 주세요.",
    instagram:shot+" 🥊\n\n"+body+"\n\n📍 "+brand+"\n체험 문의는 프로필 링크에서!\n\n#스트롱복싱 #스트롱복싱"+name+" #"+term.replace(/\s/g,"")+" #복싱체험"
  };
  return {title:heading,text:draft[channel],link,shot};
}
export function trends(t:Term,today:string){
  const last=t.history.at(-1);
  const recent=last && last.date.slice(0,10)>=dayAt(today,-1) && !last.error ? last : undefined;
  const week=recent && t.history.find(h=>!h.error && h.date.slice(0,10)===dayAt(recent.date.slice(0,10),-7));
  const prev=recent && t.history.slice(0,-1).reverse().find(h=>!h.error && h.date.slice(0,10)>=dayAt(today,-7));
  const loss=(h?:typeof recent)=>recent && h?.rank ? Math.max(0,(recent.rank??6)-h.rank) : 0;
  const label=(h?:typeof recent)=>h ? h.rank ? h.rank+"위":"미확인" : "비교 대기";
  const hit=t.signal?.webkr?.[0];
  return {term:t.term,local:recent?label(recent):"자료 없음",asOf:recent?.date.slice(0,10),
    before:label(week),drop:loss(week),dailyDrop:loss(prev),
    web:hit?.position,link:hit?.link,
    score:(recent?.rank??(recent?6:0))+loss(prev)*3+loss(week)*3+((t.signal?.change??0)>0?2:0)+(t.signal?.webkr?.length===0?1:0)};
}
export function suggest(b:Branch,today:string,done:Done[],articles:Article[]){
  const history=done.filter(d=>d.slug===b.slug && d.day>=dayAt(today,-14));
  const recent=articles.filter(a=>a.branch_name===b.name&&a.day>=dayAt(today,-30));
  const terms=b.terms.map(t=>trends(t,today)).sort((a,z)=>z.score-a.score);
  const pinned=history.find(d=>d.day===today);
  const last=history.filter(x=>x.day<today).map(d=>d.day).sort().at(-1);
  const quiet=!last||last<=dayAt(today,-7);
  const best=terms[0];
  const choices=terms.map((t,i)=>{
    const used=new Set(history.filter(h=>h.day<today).map(h=>h.topic));
    const blocks=topics.map(([title,,,pattern],index)=>({
      index,match:recent.find(a=>a.title.includes(title)||new RegExp(pattern).test(a.title)),
      used:used.has(index)
    })).filter(x=>x.index!==5||t.term.includes("키즈"));
    const start=Math.floor(Date.parse(today)/86400000)+i;
    const order=[...blocks.slice(start%blocks.length),...blocks.slice(0,start%blocks.length)];
    if(t.term.includes("키즈"))order.sort((a,b)=>Number(b.index===5)-Number(a.index===5));
    const candidates=order.filter(x=>!x.used&&!x.match);
    const fallback=order.filter(x=>!x.used);
    const slot=pinned?.term===t.term?pinned.topic:(candidates[0]??order.find(x=>!x.used)??order[0]).index;
    const similar=recent.find(a=>a.title.replace(/\s/g,"").includes(t.term.replace(/\s/g,"")))?.title;
    return {...t,topic:slot,alternatives:(candidates.length?candidates:fallback.length?fallback:order).map(x=>x.index),similar,
      repeated:!candidates.length, recentUse:history.some(h=>h.day<today&&h.term===t.term)};
  });
  const first=pinned?.term??choices.find(t=>!t.recentUse&&!t.similar&&!t.repeated)?.term??choices.find(t=>!t.repeated)?.term??best.term;
  const bookings=b.reservations.filter(v=>v.day>=today.slice(0,7)+"-01"&&v.day<=today&&!v.canceled);
  const winners=b.terms.map(t=>({term:t.term,n:bookings.filter(r=>r.linked&&r.registered&&r.term===t.term).length})).filter(t=>t.n>0).sort((a,b)=>b.n-a.n);
  return {slug:b.slug,name:b.name,choices,first,quiet,last,priority:best.score+(quiet?4:0),winners,
    monthly:{booked:bookings.length,linked:bookings.filter(r=>r.linked).length,joined:bookings.filter(r=>r.registered).length,
    tasks:done.filter(d=>d.slug===b.slug&&d.day.slice(0,7)===today.slice(0,7)).length}};
}
