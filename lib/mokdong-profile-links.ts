import { getSetting, setSetting } from "@/lib/blog-auto/repo";

export const profileLinkDefaults = {
  winter: "",
  facilities: "/links/mokdong/facilities",
  routine: "/links/mokdong/routine",
  booking: "https://booking.naver.com/booking/13/bizes/1510638",
  location: "/mokdong",
  latest: "",
};

export type ProfileLinks = typeof profileLinkDefaults;

function validLink(value: string) {
  if (!value) return true;
  if (/\s|\\/.test(value)) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

export async function getProfileLinks(): Promise<ProfileLinks> {
  const raw = await getSetting("mokdong_profile_links");
  const saved = (raw ? JSON.parse(raw) : {}) as Partial<ProfileLinks>;
  return { ...profileLinkDefaults, ...saved };
}

export async function saveProfileLinks(form: FormData) {
  const links = { ...profileLinkDefaults };
  for (const key of Object.keys(links) as (keyof ProfileLinks)[]) {
    const value = String(form.get(key) ?? "").trim();
    if (value.length > 2048 || !validLink(value)) return false;
    links[key] = value || profileLinkDefaults[key];
  }
  await setSetting("mokdong_profile_links", JSON.stringify(links));
  return true;
}