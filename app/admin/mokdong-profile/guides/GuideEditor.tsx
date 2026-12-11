"use client";

import { useRef, useState } from "react";
import RichTextEditor, { type RichTextEditorHandle } from "@/app/components/RichTextEditor";

export default function GuideEditor({ initial, save }: { initial: string; save: (form: FormData) => Promise<void> }) {
  const editor = useRef<RichTextEditorHandle>(null);
  const [content, setContent] = useState(initial);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function upload(file: File) {
    setUploading(true);
    setMessage("");
    try {
      const form = new FormData();
      form.set("file", file);
      form.set("branch", "목동점");
      form.set("category", "소식");
      form.set("postNo", "guide");
      const response = await fetch("/api/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok || !data.ok || !/^\/uploads\/blog\/mokdong\/news\/guide\/\d+\.(?:jpe?g|png|webp|gif|avif|mp4|webm)$/i.test(data.url)) {
        throw new Error("Upload failed");
      }
      const media = data.mediaType === "video"
        ? '<video src="' + data.url + '" controls playsinline preload="metadata" class="my-4 w-full rounded-xl bg-black"></video>'
        : '<img src="' + data.url + '" alt="스트롱복싱 목동점 안내 사진" loading="lazy" class="my-4 w-full rounded-xl">';
      editor.current?.insertHtml(media + "<p><br></p>");
    } catch {
      setMessage("첨부하지 못했습니다. JPG, PNG, WebP, GIF, AVIF, MP4 또는 WebM 파일을 확인해주세요.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form action={async (form) => {
      setSaving(true);
      setMessage("");
      try { await save(form); setMessage("저장했습니다. 공개 안내에 반영됐습니다."); }
      catch { setMessage("저장하지 못했습니다. 잠시 후 다시 시도해주세요."); }
      finally { setSaving(false); }
    }} className="grid gap-3">
      <label className="grid gap-1 text-sm font-semibold">
        사진·영상 첨부
        <input type="file" accept=".jpg,.jpeg,.png,.webp,.gif,.avif,.mp4,.webm" disabled={uploading || saving}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (file) void upload(file);
          }} />
      </label>
      <RichTextEditor ref={editor} value={initial} onChange={setContent} />
      <input type="hidden" name="content" value={content} />
      <button type="submit" disabled={uploading || saving} className="min-h-12 rounded-xl bg-blue-800 px-4 font-bold text-white disabled:opacity-50">
        {uploading ? "첨부 중…" : saving ? "저장 중…" : "글 저장"}
      </button>
      {message && <p role="status" className="text-sm">{message}</p>}
    </form>
  );
}