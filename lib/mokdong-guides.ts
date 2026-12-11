import { cache } from "react";
import { getSetting, setSetting } from "@/lib/blog-auto/repo";

export const guideTitles = { facilities: "목동점 시설 둘러보기", routine: "처음 오면 이렇게 운동해요" };
export type GuideKind = keyof typeof guideTitles;
export function isGuideKind(value: string): value is GuideKind {
  return value === "facilities" || value === "routine";
}

export const getGuide = cache((kind: GuideKind) => getSetting("mokdong_guide_" + kind));

export function saveGuide(kind: GuideKind, content: string) {
  return setSetting("mokdong_guide_" + kind, content);
}