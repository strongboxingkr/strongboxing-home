import type { ReactNode } from "react";

export default function MokdongLinksLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#16171a] px-4 py-8 text-white sm:py-12">
      <div className="mx-auto max-w-lg break-keep">{children}</div>
    </main>
  );
}
