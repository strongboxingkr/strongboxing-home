"use client";

import { FIRST_BOXING_POPUP_SLUG } from "@/lib/first-boxing-popup";
import { useEffect, useState } from "react";

type Popup = {
  id: number;
  title: string;
  slug: string;
  description: string;
  thumbnail: string | null;
  branch_name: string;
  category: string;
  popup_start: string;
  popup_end: string;
};

export default function PopupBanner() {
  const [popups, setPopups] = useState<Popup[]>([]);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    fetch("/api/popups")
      .then((r) => r.json())
      .then((data) => {
        if (!data.ok || data.popups.length === 0) return;

        // localStorage에서 숨긴 팝업 제거
        const now = Date.now();
        const filtered = data.popups.filter((p: Popup) => {
          if (p.slug === FIRST_BOXING_POPUP_SLUG) return false;
          const hiddenUntil = localStorage.getItem(`popup_hide_${p.id}`);
          if (!hiddenUntil) return true;
          if (hiddenUntil === "forever") return false;
          return now > Number(hiddenUntil);
        });

        if (filtered.length > 0) {
          setPopups(filtered);
          setVisible(true);
        }
      })
      .catch(() => {});
  }, []);

  if (!visible || popups.length === 0) return null;

  return (
    <>
      {popups.map((item) => (
        <a key={item.id} href={"/blog/" + item.slug} className="flex items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#21161a] px-4 py-3 text-sm font-bold hover:border-red-400">
          <span className="break-keep"><span className="mr-2 text-[#FF868F]">{item.category}</span>{item.title}</span>
          <span aria-hidden="true">→</span>
        </a>
      ))}
    </>
  );
}
