"use client";
import type { WritingPick } from "../today/writing";
import { blogFooter, withBlogFooter } from "../naverFooter";

import { useEffect, useRef, useState } from "react";

type MediaItem = {
  type: "image" | "video";
  url: string;
  name: string;
};

const BRANCH_SEO_KEYWORDS: Record<string, string[]> = {
  목동점: [
    "목동복싱", "목동복싱장", "양천구복싱", "오목교복싱", "오목교역복싱",
    "목동운동", "양천구운동", "오목교운동", "목동헬스", "양천구헬스",
    "다이어트", "체력관리", "체력증진", "운동", "복싱", "복싱운동",
    "복싱다이어트", "복싱체육관", "복싱클럽", "킥복싱", "복싱PT", "PT",
    "개인운동", "개인레슨", "운동추천", "취미운동", "직장인운동", "학생운동",
    "여성운동", "남성운동", "유산소운동", "전신운동", "스트레스해소",
    "체력키우기", "다이어트운동", "다이어트추천", "운동습관", "건강관리",
    "초보복싱", "초보운동", "복싱입문", "방학운동", "학생다이어트",
    "여름다이어트", "오목교헬스", "양천구PT", "목동PT", "목동체육관",
    "목동다이어트", "스트롱복싱", "스트롱복싱목동",
  ],
  철산점: [
    "철산복싱", "철산복싱장", "광명복싱", "철산동복싱", "광명운동",
    "철산운동", "광명헬스", "철산헬스", "다이어트", "체력관리", "운동",
    "복싱", "복싱운동", "복싱다이어트", "복싱체육관", "복싱클럽", "킥복싱",
    "복싱PT", "PT", "개인레슨", "개인운동", "운동추천", "취미운동",
    "직장인운동", "여성운동", "남성운동", "유산소운동", "전신운동",
    "스트레스해소", "체력증진", "체력키우기", "건강관리", "다이어트운동",
    "여름다이어트", "초보복싱", "초보운동", "복싱입문", "학생운동",
    "방학운동", "광명PT", "철산PT", "광명체육관", "철산체육관",
    "광명다이어트", "철산다이어트", "광명피트니스", "철산피트니스",
    "광명복싱장", "철산역복싱", "스트롱복싱", "스트롱복싱철산",
  ],
  개봉점: [
    "개봉복싱", "개봉복싱장", "개봉동복싱", "구로복싱", "고척복싱",
    "오류동복싱", "개봉운동", "구로운동", "고척운동", "구로헬스", "개봉헬스",
    "다이어트", "운동", "복싱", "복싱운동", "복싱다이어트", "복싱체육관",
    "복싱클럽", "킥복싱", "복싱PT", "PT", "개인레슨", "개인운동",
    "운동추천", "취미운동", "직장인운동", "여성운동", "남성운동", "학생운동",
    "유산소운동", "전신운동", "스트레스해소", "체력관리", "체력증진",
    "체력키우기", "건강관리", "초보복싱", "초보운동", "복싱입문",
    "방학운동", "여름다이어트", "개봉PT", "구로PT", "개봉체육관",
    "구로체육관", "개봉다이어트", "고척다이어트", "오류동운동",
    "구로피트니스", "스트롱복싱", "스트롱복싱개봉",
  ],
  신정점: [
    "신정복싱", "신정동복싱", "신정복싱장", "신정동복싱장", "양천구복싱",
    "신정네거리복싱", "신정운동", "신정동운동", "양천구운동", "신정헬스",
    "신정동헬스", "양천구헬스", "다이어트", "체력관리", "체력증진",
    "운동", "복싱", "복싱운동", "복싱다이어트", "복싱체육관", "복싱클럽",
    "킥복싱", "복싱PT", "PT", "개인레슨", "개인운동", "운동추천",
    "취미운동", "직장인운동", "학생운동", "여성운동", "남성운동",
    "유산소운동", "전신운동", "스트레스해소", "체력키우기", "건강관리",
    "다이어트운동", "여름다이어트", "초보복싱", "초보운동", "복싱입문",
    "방학운동", "학생다이어트", "신정PT", "양천구PT", "신정체육관",
    "신정다이어트", "신정피트니스", "양천구체육관", "스트롱복싱", "스트롱복싱신정",
  ],
  영등포점: [
    "영등포복싱", "영등포복싱장", "신길복싱", "대림복싱", "도림복싱",
    "문래복싱", "영등포운동", "신길운동", "대림운동", "영등포헬스",
    "신길헬스", "문래헬스", "다이어트", "체력관리", "체력증진",
    "운동", "복싱", "복싱운동", "복싱다이어트", "복싱체육관", "복싱클럽",
    "킥복싱", "복싱PT", "PT", "개인레슨", "개인운동", "운동추천",
    "취미운동", "직장인운동", "학생운동", "여성운동", "남성운동",
    "유산소운동", "전신운동", "스트레스해소", "체력키우기", "건강관리",
    "다이어트운동", "여름다이어트", "초보복싱", "초보운동", "복싱입문",
    "방학운동", "영등포PT", "신길PT", "영등포체육관", "영등포다이어트",
    "영등포피트니스", "신길체육관", "대림체육관", "스트롱복싱", "스트롱복싱영등포",
  ],
};

async function generateNaverDraft(branch: string, keyword: string, topic: string, memo = "") {
  const formData = new FormData();
  for (const [key, value] of Object.entries({branch, keyword, topic, memo})) formData.append(key, value);
  const res = await fetch("/api/naver-blog-ai", {method:"POST", body:formData});
  const {ok, draft} = await res.json();
  if (!res.ok || !ok || !draft?.title?.trim() || !draft.body?.trim()) throw Error("Empty Naver draft");
  const tags = Array.isArray(draft.hashtags)
    ? draft.hashtags.map((tag:string) => "#" + tag.replace(/^#+/, "")).join(" ")
    : String(draft.hashtags || "");
  return {branch, keyword, topic, title:String(draft.title), body:String(draft.body), tags};
}

export default function NaverEditor({pick,back="/admin"}:{pick?:WritingPick;back?:string}) {
  const result = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLTextAreaElement | null>(null);

  const [posts, setPosts] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [branchName, setBranchName] = useState(pick?.name ?? "철산점");
  const [postNo, setPostNo] = useState("");
  const [keyword, setKeyword] = useState(pick?.term ?? "");
  const [topic, setTopic] = useState(pick?.title ?? "");
  const [memo, setMemo] = useState("");
  const [seoKeywords, setSeoKeywords] = useState(
    BRANCH_SEO_KEYWORDS[pick?.name ?? "철산점"]?.join(", ") ?? ""
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [media, setMedia] = useState<MediaItem[]>([]);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    void loadPosts();
  }, []);

  // 지점 변경 시 — 편집 중이 아닐 때만 기본 키워드 자동 채우기
  useEffect(() => {
    if (!editingId) {
      setSeoKeywords(BRANCH_SEO_KEYWORDS[branchName]?.join(", ") ?? "");
    }
  }, [branchName]); // eslint-disable-line react-hooks/exhaustive-deps

  async function loadPosts() {
    const res = await fetch("/api/naver-blog-posts");
    const data = await res.json();

    if (data.ok) {
      setPosts(data.posts);
    }
  }

  function insertText(text: string) {
    const textarea = contentRef.current;

    if (!textarea) {
      setContent((prev) => prev + text);
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    setContent((prev) => prev.slice(0, start) + text + prev.slice(end));

    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = start + text.length;
      textarea.selectionEnd = start + text.length;
    }, 0);
  }

  async function handleUpload(file: File) {
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", "naver-blog");
    formData.append("branch", branchName);
    formData.append("postNo", postNo);

    try {
        const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
        });

        const data = await res.json();

        if (!res.ok || !data.ok) {
        console.error("업로드 실패 응답:", data);
        alert(data.message || "업로드 실패");
        return;
        }

        const type = file.type.startsWith("video") ? "video" : "image";

        const item: MediaItem = {
        type,
        url: data.url,
        name: file.name,
        };

        setMedia((prev) => [...prev, item]);

        if (type === "image") {
        insertText(`\n\n[사진] ${data.url}\n\n`);
        } else {
        insertText(`\n\n[영상] ${data.url}\n\n`);
        }
        } catch (error) {
            console.error("업로드 요청 오류:", error);
            alert("업로드 실패");
        } finally {
            setUploading(false);
        }
    }

  async function handleAI() {
    if (!keyword) {
      alert("키워드를 입력해줘.");
      return;
    }

    if (loading || saving || uploading) return;
    if ((content || title || hashtags) && !confirm("현재 제목, 본문, 해시태그를 새 AI 글로 바꿀까요?")) return;
    setLoading(true);
    try {
      const draft = await generateNaverDraft(branchName, keyword, topic, memo);
      setTitle(draft.title);
      setContent(draft.body);
      setHashtags(draft.tags);
      requestAnimationFrame(() => result.current?.scrollIntoView({block:"start"}));
    } catch {
      alert("네이버 본문을 만들지 못했어요. 입력한 내용은 그대로예요. 잠시 후 다시 눌러 주세요.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!title || !content) {
      alert("제목과 본문은 꼭 입력해야 해.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/naver-blog-posts", {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: editingId,
          title,
          branch_name: branchName,
          keyword,
          content,
          hashtags,
          media,
          seo_keywords: seoKeywords,
        }),
      });

      const data = await res.json();

      if (!data.ok) {
        alert(data.message || "저장 실패");
        return;
      }

      setEditingId(editingId ?? data.id);
      alert("관리자에 저장했어요. 네이버에는 직접 복사해서 올려 주세요.");
      void loadPosts();
    } catch {
      alert("저장 결과를 확인할 수 없어요. 저장된 글 목록을 확인해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(post: any) {
    setEditingId(post.id);
    setTopic("");
    setMemo("");
    setTitle(post.title || "");
    setBranchName(post.branch_name || "철산점");
    setKeyword(post.keyword || "");
    setContent(post.content || "");
    setHashtags(post.hashtags || "");
    setSeoKeywords(post.seo_keywords || "");

    try {
      setMedia(typeof post.media === "string" ? JSON.parse(post.media) : post.media || []);
    } catch {
      setMedia([]);
    }

    result.current?.scrollIntoView({block:"start"});
  }

  async function handleDelete(id: number) {
    if (!confirm("정말 삭제할까요?")) return;

    const res = await fetch("/api/naver-blog-posts", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    const data = await res.json();

    if (!data.ok) {
      alert(data.message || "삭제 실패");
      return;
    }

    alert("삭제 완료");
    loadPosts();

    if (editingId === id) {
      resetForm();
    }
  }

  function resetForm() {
    setEditingId(null);
    setBranchName(pick?.name ?? "철산점");
    setPostNo("");
    setKeyword("");
    setTopic("");
    setMemo("");
    setTitle("");
    setContent("");
    setHashtags("");
    setMedia([]);
    setSeoKeywords(BRANCH_SEO_KEYWORDS[pick?.name ?? "철산점"]?.join(", ") ?? "");
  }

  const footer = blogFooter(branchName, keyword, content);
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      alert("복사 완료!");
    } catch { window.prompt("길게 눌러 복사하세요", text); }
  }

  return (
    <main inert={loading || saving} className="min-h-screen bg-[#F5F7FA] px-3 py-5 sm:px-6 sm:py-12 text-zinc-900 [overflow-wrap:anywhere]">
      <div className="mx-auto max-w-6xl">
        <a href={back} onClick={e=>{if((title||content||hashtags||memo||media.length) && !confirm("저장하지 않은 내용은 사라져요. 오늘 할 일로 돌아갈까요?"))e.preventDefault()}} className="mb-5 inline-block py-2 font-semibold text-slate-600">← 오늘 할 일</a>
        <h1 className="mb-2 text-3xl sm:text-4xl font-black tracking-tight">
          {editingId ? "네이버 블로그 글 수정" : "네이버 블로그 글쓰기"}
        </h1>
        <p className="mb-4 text-sm text-slate-600">사진과 수업 이야기를 담아 보세요. 저장한 초안은 복사해서 네이버에 올려 주세요.</p>
        <div className="mb-4 flex flex-wrap gap-4 text-sm font-bold text-emerald-800">
          <a href="#naver-saved">저장한 초안 보기 ↓</a>
          <a href="#naver-result">직접 쓰기 ↓</a>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="min-w-0 space-y-4 rounded-3xl border border-zinc-200 bg-white p-4 sm:p-6">
            <div>
              <label className="mb-2 block font-bold">지점</label>
              <select
                value={branchName}
                aria-label="지점" onChange={e=>{setBranchName(e.target.value);if(keyword===pick?.term)setKeyword("");if(topic===pick?.title)setTopic("")}}
                className="w-full rounded-2xl border border-zinc-200 bg-white p-4"
              >
                <option>철산점</option>
                <option>목동점</option>
                <option>신정점</option>
                <option>개봉점</option>
                <option>영등포점</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-bold">AI 키워드</label>
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="지역명과 운동 키워드"
                className="w-full rounded-2xl border border-zinc-200 bg-white p-4"
              />
            </div>

            <div>
              <label className="mb-2 block font-bold">글 주제</label>
              <textarea rows={2} aria-label="글 주제"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="예: 초보자 복싱 입문"
                className="w-full rounded-2xl border border-zinc-200 bg-white p-4"
              />
            </div>

            <div>
              <label className="mb-2 block font-bold">AI 참고 메모</label>
              <textarea
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="오늘 실제로 한 운동이나 사진 속 장면을 적어 주세요."
                className="h-24 w-full rounded-2xl border border-zinc-200 bg-white p-4"
              />
            </div>
            <button
              onClick={handleAI}
              disabled={loading}
              className="w-full rounded-full bg-[#006c46] px-6 py-4 font-black text-white disabled:opacity-50"
            >
              {loading ? "AI 작성 중..." : "네이버 AI 글 생성"}
            </button>



            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="font-bold">SEO 키워드</label>
                <button
                  type="button"
                  onClick={() =>
                    setSeoKeywords(BRANCH_SEO_KEYWORDS[branchName]?.join(", ") ?? "")
                  }
                  className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-bold text-zinc-500"
                >
                  기본값 불러오기
                </button>
              </div>
              <textarea
                value={seoKeywords}
                onChange={(e) => setSeoKeywords(e.target.value)}
                placeholder="지점별 키워드"
                className="h-28 w-full rounded-2xl border border-zinc-200 bg-white p-4 text-sm"
              />
              <p className="mt-1 text-xs text-zinc-400">쉼표(,)로 구분하여 입력합니다</p>
              {seoKeywords && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {seoKeywords
                    .split(",")
                    .map((k) => k.trim())
                    .filter(Boolean)
                    .map((k, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-bold text-zinc-600"
                      >
                        #{k}
                      </span>
                    ))}
                </div>
              )}
            </div>

            <div>
              <label className="mb-2 block font-bold">글 번호</label>
              <input
                value={postNo}
                onChange={(e) => setPostNo(e.target.value)}
                placeholder="예: 001"
                className="w-full rounded-2xl border border-zinc-200 bg-white p-4"
              />
              <p className="mt-1 text-xs text-zinc-400">사진이 naver-blog/지점/글번호/ 폴더에 저장됩니다</p>
            </div>

            <div className="border-t border-zinc-200 pt-5">
              <label className="mb-2 block font-bold">사진/영상 삽입</label>
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                disabled={uploading}
                onChange={(e) => {
                  const selected = Array.from(e.target.files || []);
                  selected.forEach(handleUpload);
                  e.target.value = "";
                }}
                className="w-full rounded-2xl border border-zinc-200 bg-white p-4"
              />

              {uploading && (
                <p className="mt-2 text-sm font-bold text-[#FC5230]">
                  업로드 중...
                </p>
              )}
            </div>

            <button
              onClick={() => insertText("\n\n[사진]\n\n")}
              className="w-full rounded-full border border-zinc-200 px-6 py-3 font-bold"
            >
              [사진] 자리 넣기
            </button>

            <button
              onClick={() => insertText("\n\n[영상]\n\n")}
              className="w-full rounded-full border border-zinc-200 px-6 py-3 font-bold"
            >
              [영상] 자리 넣기
            </button>
          </aside>

          <section id="naver-result" ref={result} className="min-w-0 space-y-4 scroll-mt-16">
            <div className="rounded-3xl border border-zinc-200 bg-white p-4 sm:p-6">
              {keyword && <p className="mb-3 text-sm font-bold text-emerald-800">{branchName} · {keyword}</p>}
              <button type="button" disabled={!title} onClick={() => copy(title)} className="float-right mb-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-bold text-zinc-900">제목 복사</button>
              <label className="mb-2 block font-bold">제목</label>
              <textarea rows={2} aria-label="네이버 블로그 제목"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="네이버 블로그 제목"
                className="w-full rounded-2xl border border-zinc-200 bg-white p-3 font-bold"
              />
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-4 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label className="font-bold">본문</label>
                <button
                  disabled={!content.trim()} onClick={() => copy(withBlogFooter(content, branchName, keyword))}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-black text-zinc-900"
                >
                  {footer ? "본문 + 지점 안내 복사" : "본문 복사"}
                </button>
              </div>

              <textarea
                ref={contentRef} aria-label="네이버 블로그 본문"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="여기에 네이버 블로그 글을 직접 작성하거나 AI 생성 결과를 수정해."
                className="h-[48dvh] min-h-60 w-full rounded-2xl border border-zinc-200 bg-white p-3 leading-7"
              />
              {footer && <div className="mt-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-800">
                <b>본문 복사 시 맨 아래에 함께 들어가요</b>
                <div className="mt-3 whitespace-pre-wrap break-all leading-6">{footer}</div>
                <button type="button" disabled={!content.trim()} onClick={() => copy([withBlogFooter(content,branchName,keyword), hashtags.trim()].filter(Boolean).join("\n\n"))}
                  className="mt-4 w-full rounded-xl bg-slate-900 px-2 py-3 font-bold text-white">본문 + 지점 안내 + 태그 복사</button>
              </div>}
            </div>

            <div className="rounded-[30px] border border-zinc-200 bg-white p-6">
              <div className="mb-3 flex justify-between">
                <label className="font-bold">해시태그</label>
                <button
                  onClick={() => copy(hashtags)}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-black text-zinc-900"
                >
                  태그 복사
                </button>
              </div>

              <textarea
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                placeholder="해시태그"
                className="h-24 w-full rounded-2xl border border-zinc-200 bg-white p-4"
              />
            </div>

            {media.length > 0 && (
              <div className="rounded-[30px] border border-zinc-200 bg-white p-6">
                <h2 className="mb-4 text-2xl font-black text-zinc-900">첨부 미디어</h2>

                <div className="grid gap-3 md:grid-cols-2">
                  {media.map((item, i) => (
                    <div
                      key={`${item.url}-${i}`}
                      className="rounded-2xl border border-zinc-200 bg-white p-4"
                    >
                      <p className="mb-2 text-sm text-zinc-500">
                        {item.type === "image" ? "사진" : "영상"} {i + 1}
                      </p>

                      <p className="break-all text-sm text-zinc-600">
                        {item.url}
                      </p>

                      <button
                        onClick={() => copy(item.url)}
                        className="mt-3 rounded-full bg-white px-4 py-2 text-sm font-black text-zinc-900"
                      >
                        URL 복사
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 rounded-full bg-[#006c46] px-5 py-4 text-lg font-black text-white disabled:opacity-50"
              >
                {saving ? "저장 중..." : editingId ? "수정 저장" : "관리자에 저장"}
              </button>

              <button
                onClick={resetForm}
                className="rounded-full border border-zinc-200 px-5 py-4 text-lg font-black text-zinc-800"
              >
                새 글
              </button>
            </div>
          </section>
        </div>

        <section id="naver-saved" className="mt-12 scroll-mt-4">
          <h2 className="mb-6 text-3xl font-black text-zinc-900">저장된 네이버 블로그 글</h2>

          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="rounded-[24px] border border-zinc-200 bg-white p-5"
              >
                <p className="text-sm text-zinc-500">
                  {post.branch_name} · {post.keyword}
                </p>

                <h3 className="mt-1 text-2xl font-black text-zinc-900">{post.title}</h3>

                {post.seo_keywords && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {post.seo_keywords
                      .split(",")
                      .map((k: string) => k.trim())
                      .filter(Boolean)
                      .map((k: string, i: number) => (
                        <span
                          key={i}
                          className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-bold text-zinc-600"
                        >
                          #{k}
                        </span>
                      ))}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => handleEdit(post)}
                    className="rounded-full bg-[#FC5230] px-5 py-3 text-sm font-black text-white"
                  >
                    수정
                  </button>

                  <button
                    onClick={() => copy(withBlogFooter(post.content, post.branch_name, post.keyword || ""))}
                    className="rounded-full border border-zinc-200 px-5 py-3 text-sm font-black text-zinc-900"
                  >
                    {blogFooter(post.branch_name, post.keyword || "", post.content) ? "본문 + 지점 안내 복사" : "본문 복사"}
                  </button>

                  <button
                    onClick={() => handleDelete(post.id)}
                    className="rounded-full border border-red-500 px-5 py-3 text-sm font-black text-red-600"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}