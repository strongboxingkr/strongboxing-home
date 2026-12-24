import branches from "./insights/branches.json";

const contacts = {
  gaebong: {
    map: "https://naver.me/5aFquqcz",
    booking: "https://m.booking.naver.com/booking/13/bizes/1440071?theme=place&entry=pll&lang=ko&area=pll",
    instagram: "@strongboxing_gaebong",
  },
  sinjeong: {
    map: "https://naver.me/5nhXvzXH",
    booking: "https://booking.naver.com/booking/13/bizes/1367177",
    instagram: "@strongboxing.sinjeong",
  },
  yeongdeungpo: {
    map: "https://naver.me/G4yQwkR0",
    booking: "https://m.booking.naver.com/booking/13/bizes/1440022?theme=place&entry=pll&lang=ko&area=pll",
    instagram: "@stron_gboxinggym",
  },
  mokdong: {
    map: "https://naver.me/GII8f9Qv",
    booking: "https://booking.naver.com/booking/13/bizes/1510638",
    instagram: "@strongboxing_mokdong",
  },
  cheolsan: {
    map: "https://naver.me/F8lwn3Te",
    booking: "https://booking.naver.com/booking/12/bizes/1673598",
    instagram: "@strongboxing_cheolsan",
  },
};

function branchKey(branch: string) {
  return (Object.keys(contacts) as Array<keyof typeof contacts>)
    .find(key => key === branch || branches[key].name === branch);
}

// The editable draft stays separate, so switching branches cannot leave stale contact details.
export function blogFooter(branch: string, keyword = "", body = "") {
  const slug = branchKey(branch);
  if (!slug) return "";
  const {map, booking, instagram} = contacts[slug];
  const base = "https://strongboxing.kr/" + slug;
  const term = branches[slug].terms.find(t => t.replace(/\s/g, "") === keyword.replace(/\s/g, ""));
  const home = term ? base + "?" + new URLSearchParams({
    utm_source: "naver_blog", utm_medium: "social", utm_campaign: "local_" + slug, utm_term: term,
  }) : base;
  return [
    body.includes(map) ? "" : "📍 네이버 지도\n" + map,
    body.includes(booking) ? "" : "📅 네이버 예약\n" + booking,
    body.includes(base) ? "" : "🥊 스트롱복싱 " + branches[slug].name + " 홈페이지\n" + home,
    body.includes(instagram) || body.includes("instagram.com/" + instagram.slice(1)) ? "" : "📷 인스타그램 " + instagram,
  ].filter(Boolean).join("\n\n");
}

export function withBlogFooter(body: string, branch: string, keyword = "") {
  if (!body?.trim()) return body;
  const footer = blogFooter(branch, keyword, body);
  return footer ? body.trimEnd() + "\n\n" + footer : body;
}

export function plannerInfo(info: string, branch: string) {
  const slug = branchKey(branch);
  if (!slug) return info;
  // The planner already supplies a booking line. Keep any custom destination.
  return info.split("\n").filter(line => !line.startsWith("· 상담·예약:") ||
    (/https?:\/\//.test(line) && !line.includes(contacts[slug].booking))).join("\n");
}
