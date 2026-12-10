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

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const links = await getProfileLinks();
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <a href="/admin" className="text-sm underline">← 관리자 홈</a>
      <h1 className="my-4 text-2xl font-black">목동점 프로필 링크 수정</h1>
      <p className="mb-5 text-sm text-zinc-600">홈페이지 경로(/blog/…) 또는 https://로 시작하는 주소를 넣어주세요. 비우면 기존 기본 연결을 사용합니다. 오전반은 카드 안에 안내를 펼치고, 최근 소식은 목동점 최신 글로 연결합니다.</p>
      {status === "saved" && <p role="status" className="mb-4 text-green-800">저장했습니다.</p>}
      {status === "invalid" && <p role="alert" className="mb-4 text-red-700">홈페이지 경로 또는 HTTPS 주소를 확인해주세요.</p>}
      {status === "error" && <p role="alert" className="mb-4 text-red-700">저장하지 못했습니다. 다시 시도해주세요.</p>}
      <form action={save} className="grid gap-4 rounded-2xl bg-white p-5">
        {(Object.keys(fields) as (keyof ProfileLinks)[]).map((key) => (
          <label key={key} className="grid gap-1.5 text-sm font-bold">
            {fields[key]}
            <input name={key} defaultValue={links[key]} maxLength={2048} inputMode="url" autoCapitalize="none" spellCheck={false} className="min-h-11 rounded-lg border border-zinc-300 px-3 text-base font-normal" />
          </label>
        ))}
        <button className="min-h-11 rounded-lg bg-red-700 px-4 font-bold text-white">링크 저장</button>
        <a href="/links/mokdong" className="text-center text-sm underline">공개 페이지 보기</a>
      </form>
    </main>
  );
}