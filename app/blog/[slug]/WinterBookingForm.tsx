"use client";

import { useRef, useState, type FormEvent } from "react";
import { reservationAttribution } from "@/lib/reservation-attribution";
import { winterTimes } from "@/lib/mokdong-winter-booking";

const inputClass = "min-h-12 w-full min-w-0 rounded-lg border border-white/20 bg-[#101217] px-3 text-base text-white [color-scheme:dark]";

export default function WinterBookingForm({ dates }: { dates: { value: string; label: string }[] }) {
  const sending = useRef(false);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || sent) return;
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const phone = String(fields.get("phone") ?? "").replace(/\D/g, "");
    if (!name || !/^01[016789]\d{7,8}$/.test(phone)) {
      setError("이름과 휴대전화 번호를 확인해주세요.");
      return;
    }
    sending.current = true;
    setPending(true);
    setError("");
    try {
      const campaign = reservationAttribution(Object.fromEntries(new URLSearchParams(window.location.search)));
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, branch: "목동점",
          reservation_date: fields.get("date"),
          reservation_time: fields.get("time"),
          reservation_type: "일일 체험",
          booking_program: "mokdong-winter-morning",
          message: "목동점 2027 겨울방학 오전반 원데이 체험",
          attribution: { ...campaign, source: "branch" },
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setError(result.message || "접수하지 못했습니다. 다시 시도해주세요.");
        return;
      }
      setSent(true);
    } catch {
      setError("접수 결과를 확인하지 못했습니다. 다시 시도하거나 목동점으로 전화해주세요.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <section id="winter-booking" aria-labelledby="winter-booking-title" className="mt-6 rounded-2xl border border-blue-300/30 bg-[#171f31] p-4 text-white sm:mt-14 sm:p-8">
      <h2 id="winter-booking-title" className="break-keep text-balance text-xl font-black sm:text-2xl">목동점 오전반 상담 및 방문 예약</h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-200">원데이 체험 30,000원 현장 결제<br />당일 등록 시 체험비 전액 차감</p>
      {sent ? (
        <p role="status" className="mt-5 rounded-lg bg-white/10 p-4">예약 신청이 접수됐습니다. 목동점에서 전화 또는 문자로 확정 일정을 안내드립니다.</p>
      ) : dates.length ? (
        <form onSubmit={submit} className="mt-4 grid gap-3">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <label className="grid gap-1.5 text-sm font-semibold col-span-2 sm:col-span-1">이름<input name="name" required maxLength={40} autoComplete="name" className={inputClass} /></label>
            <label className="grid gap-1.5 text-sm font-semibold col-span-2 sm:col-span-1">휴대전화<input name="phone" type="tel" required maxLength={20} autoComplete="tel" placeholder="010-0000-0000" className={inputClass} /></label>
            <label className="col-span-2 grid min-w-0 gap-1.5 text-sm font-semibold sm:col-span-1">희망 날짜<select name="date" required defaultValue="" className={inputClass}>
              <option value="" disabled>날짜 선택</option>
              {dates.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select></label>
            <label className="col-span-2 grid min-w-0 gap-1.5 text-sm font-semibold sm:col-span-1">희망 시간<select name="time" required defaultValue="" className={inputClass}>
              <option value="" disabled>시간 선택</option>
              {winterTimes.map((time) => <option key={time} value={time}>오전 {time.slice(0, 2)}시</option>)}
            </select></label>
          </div>
          <p className="text-xs leading-relaxed text-zinc-300">신청하시면 목동점에서 남겨주신 번호로 연락드려 방문 일정을 안내해드립니다.</p>
          {error && <p role="alert" className="text-sm text-red-200">{error}</p>}
          <button type="submit" disabled={pending} className="min-h-12 rounded-lg bg-[#D01E2E] px-4 font-bold text-white hover:bg-[#B71C2B] disabled:opacity-60">{pending ? "접수 중…" : "상담 및 방문 예약하기"}</button>
        </form>
      ) : <p className="mt-5">겨울방학 오전반 온라인 예약이 종료됐습니다.</p>}
      <a href="tel:0226435971" className="mt-2 inline-flex min-h-11 items-center text-sm text-blue-200 underline underline-offset-4">목동점 전화 문의 · 02-2643-5971</a>
    </section>
  );
}