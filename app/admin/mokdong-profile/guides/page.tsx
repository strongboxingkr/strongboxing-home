import Link from "next/link";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import GuideEditor from "./GuideEditor";
import { facilityBody } from "@/app/links/mokdong/FacilitiesGuide";
import { routineBody } from "@/app/links/mokdong/RoutineGuide";
import { getGuide, guideTitles, isGuideKind, saveGuide } from "@/lib/mokdong-guides";

const defaultBodies = { facilities: facilityBody, routine: routineBody };

export default async function Page({ searchParams }: { searchParams: Promise<{ guide?: string }> }) {
  const { guide = "facilities" } = await searchParams;
  if (!isGuideKind(guide)) redirect("/admin/mokdong-profile/guides");
  const kind = guide;
  const content = (await getGuide(kind)) || defaultBodies[kind];

  async function save(form: FormData) {
    "use server";
    const password = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
    if (!password || (await cookies()).get("admin-password")?.value !== password) throw new Error("Authentication required");
    const body = String(form.get("content") ?? "").trim();
    if (!body || body.length > 200000) throw new Error("Invalid body");
    await saveGuide(kind, body);
    revalidatePath("/links/mokdong/" + kind);
    revalidatePath("/mokdong/" + kind);
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link href="/admin/mokdong-profile" className="text-sm underline">← 지점 프로필 관리</Link>
      <h1 className="my-4 text-2xl font-black">목동점 안내 글 편집</h1>
      <nav aria-label="안내 글 선택" className="mb-4 flex flex-wrap gap-2">
        {(["facilities", "routine"] as const).map((item) => (
          <Link key={item} href={"?guide=" + item} aria-current={item === kind ? "page" : undefined} className={"rounded-lg px-3 py-2 text-sm font-bold " + (item === kind ? "bg-blue-800 text-white" : "bg-white text-blue-900")}>{guideTitles[item]}</Link>
        ))}
      </nav>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-zinc-700">
        <p>저장하면 인스타 프로필과 목동점 홈페이지에 함께 반영됩니다.</p>
        <a href={"/links/mokdong/" + kind} target="_blank" rel="noreferrer" className="underline">공개 글 보기 ↗</a>
      </div>
      <GuideEditor key={kind} initial={content} save={save} />
    </main>
  );
}