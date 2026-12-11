import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getProfileLinks, saveProfileLinks, type ProfileLinks } from "@/lib/mokdong-profile-links";

const fields: Record<keyof ProfileLinks, string> = {
  winter: "📢 겨울 오전반 자세히 보기",
  facilities: "시설 사진",
  routine: "첫 방문 운동 안내",
  booking: "방문 예약",
  location: "운영시간 · 찾아오는 길",
  latest: "목동점 최근 소식",
};

function editorFor(destination: string) {
  try {
    const url = new URL(destination, "https://strongboxing.kr");
    if (!["https://strongboxing.kr", "https://www.strongboxing.kr"].includes(url.origin)) return null;
    const path = url.pathname.replace(/\/$/, "");
    const guide = path.match(/^\/(?:links\/)?mokdong\/(facilities|routine)$/);
    if (guide) return "/admin/mokdong-profile/guides?guide=" + guide[1];
    const post = path.match(/^\/blog\/([^/]+)$/);
    return post ? "/admin?edit=" + encodeURIComponent(decodeURIComponent(post[1])) : null;
  } catch {
    return null;
  }
}

async function save(form: FormData) {
  "use server";
  const password = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
  if (!password || (await cookies()).get("admin-password")?.value !== password) redirect("/admin-login");
  let status = "error";
  try {
    status = await saveProfileLinks(form) ? "saved" : "invalid";
  } catch (error) {
    console.error("Could not save Mokdong profile links", error);
  }
  redirect("/admin/mokdong-profile?status=" + status);
}

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; branch?: string }> }) {
  const { status, branch: selectedBranch } = await searchParams;
  const branch = ["gaebong", "sinjeong", "cheolsan", "yeongdeungpo"].includes(selectedBranch ?? "") ? selectedBranch! : "mokdong";
  const links = branch === "mokdong" ? await getProfileLinks() : null;
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <a href="/admin" className="text-sm underline">← 관리자 홈</a>
      <h1 className="my-4 text-2xl font-black">지점 프로필 관리</h1>
      <nav aria-label="지점 선택" className="mb-5 flex flex-wrap gap-2">
        {Object.entries({ mokdong: "목동점", gaebong: "개봉점", sinjeong: "신정점", cheolsan: "철산점", yeongdeungpo: "영등포점" }).map(([key, label]) => (
          <a key={key} href={"?branch=" + key} aria-current={branch === key ? "page" : undefined} className={"rounded-lg px-3 py-2 text-sm font-bold " + (branch === key ? "bg-blue-800 text-white" : "bg-white text-blue-900")}>{label}</a>
        ))}
      </nav>
      {links ? <>
      <a href="/admin/mokdong-profile/guides" className="mb-5 inline-block rounded-lg bg-blue-800 px-4 py-3 font-bold text-white">시설·첫 방문 안내 글 수정</a>
      <h2 className="mb-2 text-xl font-bold">목동점 연결 주소</h2>
      <p className="mb-5 text-sm text-zinc-600">홈페이지 경로(/blog/…) 또는 https://로 시작하는 주소를 넣어주세요. 비우면 기존 기본 연결을 사용합니다. 오전반은 카드 안에 안내를 펼치고, 최근 소식은 목동점 최신 글로 연결합니다.</p>
      {status === "saved" && <p role="status" className="mb-4 text-green-800">저장했습니다.</p>}
      {status === "invalid" && <p role="alert" className="mb-4 text-red-700">홈페이지 경로 또는 HTTPS 주소를 확인해주세요.</p>}
      {status === "error" && <p role="alert" className="mb-4 text-red-700">저장하지 못했습니다. 다시 시도해주세요.</p>}
      <form action={save} className="grid gap-4 rounded-2xl bg-white p-5">
        {(Object.keys(fields) as (keyof ProfileLinks)[]).map((key) => {
          const editHref = key === "latest" ? null : editorFor(links[key]);
          return (
            <div key={key} className="grid gap-1.5 text-sm font-bold">
              <div className="flex flex-wrap items-center justify-between gap-x-3">
                <label htmlFor={"profile-link-" + key}>{fields[key]}</label>
                {editHref && (
                  <a href={editHref} aria-label={fields[key] + " 글 수정"} className="inline-flex min-h-10 items-center rounded-lg bg-blue-50 px-3 text-blue-900 hover:bg-blue-100">글 수정 →</a>
                )}
              </div>
              <input id={"profile-link-" + key} name={key} defaultValue={links[key]} maxLength={2048} inputMode="url" autoCapitalize="none" spellCheck={false} className="min-h-11 rounded-lg border border-zinc-300 px-3 text-base font-normal" />
            </div>
          );
        })}
        <button className="min-h-11 rounded-lg bg-red-700 px-4 font-bold text-white">링크 저장</button>
        <a href="/links/mokdong" className="text-center text-sm underline">공개 페이지 보기</a>
      </form>
      </> : (
        <div className="grid gap-3 rounded-xl bg-white p-5">
          <a href={"/" + branch} className="underline">공개 지점 페이지 보기 ↗</a>
          <a href="/admin/branch-info" className="underline">지점 정보 관리</a>
        </div>
      )}
    </main>
  );
}