import type { Metadata } from "next";
import GuideLayout from "@/app/links/mokdong/layout";
import FacilitiesGuide from "@/app/links/mokdong/FacilitiesGuide";

export const metadata: Metadata = {
  title: { absolute: "스트롱복싱 목동점 시설 안내" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong/facilities" },
};

export default function MokdongFacilitiesPage() {
  return (
    <GuideLayout>
      <FacilitiesGuide fromWebsite />
    </GuideLayout>
  );
}