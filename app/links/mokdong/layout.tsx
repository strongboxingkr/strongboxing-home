import type { ReactNode } from "react";

export default function MokdongLinksLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#16171a] px-4 py-8 text-white has-[#mokdong-profile]:bg-[#f4f2ed] has-[#mokdong-profile]:text-[#171716] has-[#mokdong-profile]:py-6 sm:py-12">
      <div className="mx-auto max-w-lg break-keep">{children}</div>
    </main>
  );
}
