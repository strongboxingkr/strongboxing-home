import type { Metadata } from "next";
import FacilitiesGuide from "../FacilitiesGuide";

export const metadata: Metadata = {
  title: { absolute: "스트롱복싱 목동점 시설 안내" },
  alternates: { canonical: "https://strongboxing.kr/links/mokdong/facilities" },
};

export default function MokdongFacilitiesPage() {
  return <FacilitiesGuide />;
}