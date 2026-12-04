import type { Metadata } from "next";
import GuideLayout from "@/app/links/mokdong/layout";
import RoutineGuide from "@/app/links/mokdong/RoutineGuide";

export const metadata: Metadata = {
  title: { absolute: "처음 오면 이렇게 운동해요 | 스트롱복싱 목동점" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong/routine" },
};

export default function MokdongRoutinePage() {
  return (
    <GuideLayout>
      <RoutineGuide fromWebsite />
    </GuideLayout>
  );
}