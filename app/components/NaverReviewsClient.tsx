"use client";

import { useState } from "react";

const branches = ["전체", "개봉점", "신정점", "목동점", "철산점", "영등포점"];

export default function NaverReviewsClient({ reviews, branchMode = false }: { reviews: any[]; branchMode?: boolean }) {
  const [selectedBranch, setSelectedBranch] = useState("전체");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered =
    branchMode || selectedBranch === "전체"
      ? reviews
      : reviews.filter((review) => review.branch_name === selectedBranch);

  const visibleReviews = filtered.slice(0, visibleCount);

  function changeBranch(branch: string) {
    setSelectedBranch(branch);
    setVisibleCount(6);
  }

  return (
    <>
      {!branchMode && (
      <div className="mb-5 grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
        {branches.map((branch) => (
          <button
            key={branch} aria-pressed={selectedBranch === branch}
            onClick={() => changeBranch(branch)}
            className={`min-h-11 whitespace-nowrap rounded-lg border px-1 text-[13px] font-bold transition-colors sm:px-4 ${
              selectedBranch === branch
                ? "border-[#D01E2E] bg-[#D01E2E] text-white"
                : "border-white/10 bg-[#141416] text-zinc-300 hover:border-[#D01E2E]/50"
            }`}
          >
            {branch}
          </button>
        ))}
      </div>
      )}

      <div className="grid gap-5 md:grid-cols-3">
        {visibleReviews.map((review) => (
          <div
            key={review.id}
            className="rounded-[14px] border border-[#4A4C50]/25 bg-[#141416] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.12]"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold text-[#D01E2E]">
                {review.branch_name}
              </p>

              <p className="text-sm text-[#8A8D91]">
                {review.review_date || ""}
              </p>
            </div>

            <p className="text-[10px] font-black tracking-[0.25em]" style={{ color: "#3A3A3E" }}>
              NAVER REVIEW
            </p>

            <p className="mt-3 text-sm text-[#8A8D91]">
              {review.reviewer_name || "네이버 리뷰"}
            </p>

            <p className="mt-4 line-clamp-6 whitespace-pre-wrap leading-[1.85] text-[15px] text-[#E8E8E8]">
              {review.content}
            </p>

            {review.image_url && (
              <img
                src={review.image_url}
                alt="네이버 리뷰 캡처"
                className="mt-5 h-48 w-full rounded-[14px] border border-white/10 object-cover"
              />
            )}
          </div>
        ))}
      </div>

      {filtered.length > visibleCount && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="rounded-[10px] border border-[#D01E2E]/40 px-8 py-3.5 font-black text-[#D01E2E] transition hover:bg-[#D01E2E]/8"
          >
            리뷰 더 불러오기
          </button>
        </div>
      )}
    </>
  );
}
