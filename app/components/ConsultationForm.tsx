"use client";

import { consultationSlots, type ReservationType } from "@/lib/consultation-slots";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { reservationAttribution, type ReservationAttribution } from "@/lib/reservation-attribution";
import { trackEvent, trackReservationComplete } from "@/lib/gtag";

/* ── 지점 데이터 ─────────────────────────────────────────── */
const branchData: Record<string, {
  slug: string;
  address: string;
  phone: string;
  hours: string;
  times: Record<number, string[]>;
}> = {
  목동점: {
    slug: "mokdong",
    address: "서울 양천구 목동 909-6 우방빌딩 4층",
    phone: "02-2643-5971",
    hours: "평일 14:00–24:00 · 토 11:00–16:00 · 일 휴무",
    times: {
      1: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      2: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      3: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      4: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      5: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      6: ["11:00","12:00","13:00","14:00","15:00"],
    },
  },
  신정점: {
    slug: "sinjeong",
    address: "서울 양천구 신정동 1021-7 태화상가 2층",
    phone: "02-2647-3373",
    hours: "평일 10:00–24:00 (14:00–15:00 휴게) · 토 10:00–16:00",
    times: {
      1: ["10:00","11:00","12:00","13:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      2: ["10:00","11:00","12:00","13:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      3: ["10:00","11:00","12:00","13:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      4: ["10:00","11:00","12:00","13:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      5: ["10:00","11:00","12:00","13:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      6: ["10:00","11:00","12:00","13:00","14:00","15:00"],
    },
  },
  개봉점: {
    slug: "gaebong",
    address: "서울 구로구 개봉동 166-5 유원빌딩 지하 1층",
    phone: "02-2060-1279",
    hours: "평일 13:00–23:00 · 주말 운영 여부는 지점 문의",
    times: {
      1: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      2: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      3: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      4: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      5: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
    },
  },
  철산점: {
    slug: "cheolsan",
    address: "경기 광명시 철산동 56-14 3층",
    phone: "02-2066-0406",
    hours: "평일 14:00–23:00 · 토·일 14:00–18:00 · 공휴일 휴무",
    times: {
      1: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      2: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      3: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      4: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      5: ["14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00","23:00"],
      6: ["14:00","15:00","16:00","17:00"],
      0: ["14:00","15:00","16:00","17:00"],
    },
  },
  영등포점: {
    slug: "yeongdeungpo",
    address: "서울 영등포구 도림로 313 건영상가 2층",
    phone: "02-831-9312",
    hours: "평일 13:00–23:00 · 주말 운영 여부는 지점 문의",
    times: {
      1: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      2: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      3: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      4: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
      5: ["13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00","22:00"],
    },
  },
};

const GOALS = ["다이어트", "체력 향상", "취미", "자녀 운동", "기타"];

function getToday() {
  return new Date(Date.now() + 9 * 3600000).toISOString().split("T")[0];
}

function getAvailableTimes(branch: string, dateString: string, type: ReservationType): string[] {
  if (!dateString || dateString < getToday()) return [];
  const date = new Date(dateString);
  const day = date.getUTCDay();
  const allTimes = consultationSlots(branchData[branch]?.times[day] ?? [], type);

  // 오늘 날짜면 이미 지난 시간 제외
  if (dateString === getToday()) {
    const now = new Date(Date.now() + 9 * 3600000);
    const currentH = now.getUTCHours();
    const currentM = now.getUTCMinutes();
    return allTimes.filter((t) => {
      const [h, m] = t.split(":").map(Number);
      return h > currentH || (h === currentH && m > currentM);
    });
  }
  return allTimes;
}

/* ── 테마 상수 ─────────────────────────────────────────── */
const DARK = {
  page:        "bg-[#0E0E10]",
  section:     "bg-[#0E0E10] text-white",
  card:        "border border-[#2C2C30] bg-[#141416]",
  cardHover:   "hover:border-[#4A4C50]",
  input:       "w-full rounded-[6px] border border-[#2C2C30] bg-[#0E0E10] px-4 py-3.5 text-[#F5F4F1] placeholder-[#95959f] outline-none transition focus:border-[#D01E2E]",
  label:       "block text-[12px] font-bold tracking-[0.08em] text-zinc-300 mb-1.5",
  heading:     "text-[#F5F4F1]",
  sub:         "text-[#BBBBc4]",
  muted:       "text-[#aaaab3]",
  goalDefault: "bg-[#1C1C1F] text-[#BBBBc4] hover:bg-[#252528] hover:text-[#F5F4F1]",
  resetBtn:    "bg-[#1C1C1F] text-[#F5F4F1] hover:bg-[#252528]",
  branchBox:   "rounded-[6px] border border-[#2C2C30] bg-[#141416] px-4 py-3 text-[13px] space-y-1.5",
  branchMuted: "text-[#BBBBc4]",
  branchLink:  "text-[#BBBBc4] hover:text-[#F5F4F1]",
  colorScheme: "dark" as "dark" | "light",
  doneBtn:     "bg-[#1C1C1F] text-[#F5F4F1] hover:bg-[#252528]",
};

const LIGHT = {
  page:        "bg-[#F9F8F5]",
  section:     "bg-[#F9F8F5] text-[#0E0E10]",
  card:        "border border-[#E0DDD6] bg-[#fff]",
  cardHover:   "hover:border-[#C8C5BD]",
  input:       "w-full rounded-[6px] border border-[#E0DDD6] bg-[#fff] px-4 py-3.5 text-[#0E0E10] placeholder-[#aaa] outline-none transition focus:border-[#D01E2E]",
  label:       "block text-[12px] font-bold tracking-[0.08em] text-[#6B6B72] mb-1.5",
  heading:     "text-[#0E0E10]",
  sub:         "text-[#4A4A52]",
  muted:       "text-[#888]",
  goalDefault: "bg-[#F0EEE9] text-[#4A4A52] hover:bg-[#E8E6DF] hover:text-[#0E0E10]",
  resetBtn:    "bg-[#F0EEE9] text-[#0E0E10] hover:bg-[#E8E6DF]",
  branchBox:   "rounded-[6px] border border-[#E0DDD6] bg-[#F9F8F5] px-4 py-3 text-[13px] space-y-1.5",
  branchMuted: "text-[#6B6B72]",
  branchLink:  "text-[#6B6B72] hover:text-[#0E0E10]",
  colorScheme: "light" as "dark" | "light",
  doneBtn:     "bg-[#F0EEE9] text-[#0E0E10] hover:bg-[#E8E6DF]",
};

const facilityPhotos: Record<string, string> = {
  목동점: "/images/gallery/gallery-2.jpg",
  신정점: "/uploads/blog/sinjeong/news/sinjeong-2027-winter-kids-boxing/group-class.jpg",
  개봉점: "/images/branches/gaebong.jpg",
  철산점: "/images/branches/cheolsan.jpg",
  영등포점: "/images/branches/yeongdeungpo.jpg",
};

const branchCoordinates = [
  { name: "개봉점", latitude: 37.4950, longitude: 126.8580 },
  { name: "신정점", latitude: 37.5185, longitude: 126.8560 },
  { name: "목동점", latitude: 37.5290, longitude: 126.8720 },
  { name: "철산점", latitude: 37.4895495, longitude: 126.8652713 },
  { name: "영등포점", latitude: 37.5075, longitude: 126.8990 },
];

function nearestBranch({ latitude, longitude }: Pick<GeolocationCoordinates, "latitude" | "longitude">) {
  const radians = Math.PI / 180;
  let nearest = branchCoordinates[0];
  let shortest = Infinity;
  for (const branch of branchCoordinates) {
    const latDelta = (branch.latitude - latitude) * radians;
    const lngDelta = (branch.longitude - longitude) * radians;
    const distance = Math.sin(latDelta / 2) ** 2
      + Math.cos(latitude * radians) * Math.cos(branch.latitude * radians) * Math.sin(lngDelta / 2) ** 2;
    if (distance < shortest) { nearest = branch; shortest = distance; }
  }
  return nearest.name;
}

type PreviewBranch = { name: string; address: string; phone: string };

export default function ConsultationForm({ theme = "dark", previewBranch, suggestNearest = false, compactDesktop = false, initialOneDay = false, lockBranch = false, attribution, backLink }: { theme?: "dark" | "light"; previewBranch?: PreviewBranch; suggestNearest?: boolean; compactDesktop?: boolean; initialOneDay?: boolean; lockBranch?: boolean; attribution?: ReservationAttribution; backLink?: ReactNode }) {
  const t = theme === "light" ? LIGHT : DARK;
  const [reservationType, setReservationType] = useState<"방문 상담" | "일일 체험">(initialOneDay ? "일일 체험" : "방문 상담");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    function record(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link) return;
      const page = window.location.pathname;
      if (link.closest('#branches') && link.pathname.split('/').length === 2) trackEvent('branch_open', { branch: link.pathname.slice(1) });
      if (link.protocol === 'tel:') trackEvent('phone_click', { page });
      if (['booking.naver.com', 'm.booking.naver.com'].includes(link.hostname)) trackEvent('naver_reservation_click', { page });
      if (new URL(link.href).searchParams.has('reserve')) trackEvent('reservation_click', { page, reservation_type: new URL(link.href).searchParams.get('reserve') });
    }
    document.addEventListener('click', record);
    return () => document.removeEventListener('click', record);
  }, []);
  const started = useRef(false);
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("booking-in-view", entry.isIntersecting);
    });
    observer.observe(contact);
    const actions = document.querySelector("[data-branch-actions]");
    const dock = document.querySelector<HTMLElement>("nav[data-booking-bar]");
    const actionObserver = new IntersectionObserver(([entry]) => {
      if (dock) dock.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0;
    }, { rootMargin: "-56px 0px 0px 0px" });
    if (actions) actionObserver.observe(actions);
    return () => {
      observer.disconnect();
      actionObserver.disconnect();
      if (dock) dock.hidden = false;
      document.body.classList.remove("booking-in-view");
    };
  }, []);
  const userChoseBranch = useRef(false);
  const [showHours, setShowHours] = useState(false);
  const hoursId = useId();
  const fieldId = useId();
  const dateId = useId();
  const timeId = useId();
  const [locationSuggested, setLocationSuggested] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    branch: previewBranch?.name ?? "",
    reservation_date: "",
    reservation_time: "",
    goal: "",
    message: "",
  });

  useEffect(() => {
    if (!suggestNearest || previewBranch || !navigator.geolocation) return;
    let cancelled = false;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (cancelled || userChoseBranch.current) return;
        const branch = nearestBranch(coords);
        setLocationSuggested(true);
        setForm((current) => ({ ...current, branch }));
      },
      () => {},
      { timeout: 6000, maximumAge: 60000 },
    );
    return () => { cancelled = true; };
  }, [suggestNearest, previewBranch]);

  const times = useMemo(
    () => getAvailableTimes(form.branch, form.reservation_date, reservationType),
    [form.branch, form.reservation_date, reservationType]
  );

  const branchInfo = previewBranch?.name === form.branch ? previewBranch : branchData[form.branch];

  function handleBranchChange(branch: string) {
    userChoseBranch.current = true;
    setLocationSuggested(false);
    trackEvent("booking_branch_select", { branch_name: branch });
    // 지점 변경 시 선택된 날짜·시간이 유효한지 재검증
    const newTimes = getAvailableTimes(branch, form.reservation_date, reservationType);
    const timeStillValid = newTimes.includes(form.reservation_time);
    setForm((f) => ({
      ...f,
      branch,
      reservation_date: newTimes.length ? f.reservation_date : "",
      reservation_time: timeStillValid ? f.reservation_time : "",
    }));
  }

  function handleDateChange(dateString: string) {
    userChoseBranch.current = true;
    const available = getAvailableTimes(form.branch, dateString, reservationType);
    if (dateString && available.length === 0) {
      alert("선택한 날짜에는 예약 가능한 시간이 없습니다. 다른 날짜를 선택해 주세요.");
      setForm((f) => ({ ...f, reservation_date: "", reservation_time: "" }));
      return;
    }
    setForm((f) => ({ ...f, reservation_date: dateString, reservation_time: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!getAvailableTimes(form.branch, form.reservation_date, reservationType).includes(form.reservation_time)) {
      setError("희망 시간을 선택해주세요.");
      return;
    }
    setError("");
    const source = previewBranch && attribution ? "branch" : window.location.pathname === "/" ? "home" : "reservation";
    const campaign = reservationAttribution({ ...Object.fromEntries(new URLSearchParams(window.location.search)), ...attribution });
    setLoading(true);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, reservation_type: reservationType, attribution: { ...campaign, source } }),
      });
      const data = await res.json();
      if (!data.ok) {
        setError(data.message || "예약 접수에 실패했습니다. 다시 시도해주세요.");
        return;
      }
      trackReservationComplete({ branch_name: form.branch, booking_source: source, reservation_type: reservationType, ...campaign });
      setDone(true);
    } catch {
      setError("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  /* ── 완료 화면 ── */
  if (done) {
    return (
      <section className={`min-h-screen ${t.page} flex items-center justify-center px-6 py-20`}>
        <div className="text-center max-w-sm">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#D01E2E]/10">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#D01E2E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-[11px] font-black tracking-[0.3em] text-[#D01E2E] mb-3">예약 접수 완료</p>
          <h2 className={`text-3xl font-black tracking-tight ${t.heading} mb-4`}>
            신청이 완료되었습니다
          </h2>
          <p className={`text-[15px] leading-7 ${t.sub} mb-8`}>
            {form.branch} 담당자가 확인 후<br />연락처로 안내드립니다.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {branchData[form.branch] && (
              <Link
                href={"/" + branchData[form.branch].slug}
                className="rounded-[6px] bg-[#D01E2E] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#B71928]"
              >
                {form.branch} 보기
              </Link>
            )}
            <Link href="/" className={t.doneBtn + " rounded-[6px] px-6 py-3.5 text-sm font-bold transition"}>
              메인으로
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={t.section + " booking-panel"}>
      <div className={`mx-auto max-w-6xl px-4 py-5 md:py-12 lg:grid ${compactDesktop ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] lg:gap-10 lg:py-8 xl:gap-14" : "lg:grid-cols-[1fr_480px] lg:gap-16 xl:gap-24"}`}>

        {/* ── 왼쪽: 소개 ── */}
        <div className="mb-4 lg:mb-0 lg:sticky lg:top-24 lg:self-start">
          {backLink}
          <h2 className={`break-keep text-2xl font-black tracking-tight md:text-4xl ${t.heading}`}>
            {lockBranch ? form.branch + " 예약" : "방문 예약"}
          </h2>
          {form.branch && <figure className="m-0 mt-5 hidden lg:block">
            <div className="relative aspect-[16/8] max-h-64 overflow-hidden rounded-[6px] lg:aspect-[4/3] lg:max-h-none">
              <Image
                src={facilityPhotos[form.branch]}
                alt={`스트롱복싱 ${form.branch} 시설 내부`}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className={`mt-2 text-xs ${t.sub}`}>스트롱복싱 {form.branch} 시설</figcaption>
          </figure>}
        </div>

        {/* ── 오른쪽: 폼 ── */}
        <div>
          {/* 예약 유형 선택 */}
          <div role="group" aria-label="예약 유형" className="grid grid-cols-2 gap-1 rounded-xl bg-neutral-500/15 p-1">
            {(["방문 상담", "일일 체험"] as const).map((type) => {
              const active = reservationType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setReservationType(type);
                    trackEvent("booking_type_select", { reservation_type: type });
                    setForm((f) => ({
                      ...f,
                      reservation_time: getAvailableTimes(f.branch, f.reservation_date, type).includes(f.reservation_time) ? f.reservation_time : "",
                    }));
                  }}
                  aria-pressed={active}
                  className={`inline-flex min-h-12 items-center justify-center gap-1.5 rounded-lg px-1 text-sm font-bold transition-colors ${active
                    ? "bg-[#D01E2E] text-white shadow-sm"
                    : t.sub + " hover:bg-neutral-500/10"}`}
                >
                  {active && <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  {type === "일일 체험" ? "원데이 체험" : type}
                </button>
              );
            })}
          </div>

          <div aria-live="polite" className={`my-4 min-h-12 break-keep text-sm leading-6 ${t.sub}`}>
            {reservationType === "일일 체험" ? (
              <>
                <p className={`font-bold ${t.heading}`}>50분 수업 · <span className="whitespace-nowrap tabular-nums">30,000원</span> 현장 결제</p>
                <p>당일 등록 시 체험비 전액 차감</p>
              </>
            ) : (
              <>
                <p className={`font-bold ${t.heading}`}>시설 둘러보기 · 수업 안내</p>
                <p>운동 목표에 맞춰 상담해 드려요.</p>
              </>
            )}
          </div>

          <form onChange={() => {
            if (started.current) return;
            started.current = true;
            trackEvent("booking_input_start", { reservation_type: reservationType, page: window.location.pathname });
          }} onSubmit={handleSubmit} className={`space-y-4 ${compactDesktop ? "lg:space-y-2.5 lg:[&_input]:min-h-10 lg:[&_input]:py-2 lg:[&_select]:min-h-10 lg:[&_select]:py-2 lg:[&_textarea]:h-12 lg:[&_textarea]:py-2 lg:[&_label]:mb-1" : ""}`}>
            {Object.entries(attribution ?? {}).map(([key, value]) => <input key={key} type="hidden" name={key} value={value} />)}
            {/* 방문 지점 */}
            <div>
              <label htmlFor={lockBranch ? undefined : fieldId + "-branch"} className={t.label}>방문 지점</label>
              {lockBranch ? <p className={t.input}>{form.branch}</p> : <select
                id={fieldId + "-branch"} required aria-label="방문 지점"
                value={form.branch}
                onChange={(e) => handleBranchChange(e.target.value)}
                className={t.input}
                style={{ colorScheme: t.colorScheme }}
              >
                <option value="" disabled>지점을 선택해 주세요</option>
                {Object.keys(branchData).map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>}
              {locationSuggested && <p className={`mt-2 text-xs ${t.sub}`}>현재 위치에서 가까운 지점을 선택했어요. 다른 지점으로 바꿀 수 있어요.</p>}
              {/* 지점 정보 */}
              {branchInfo && <><div className={`mt-2 ${t.branchBox} ${compactDesktop ? "lg:flex lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-3 lg:gap-y-1 lg:space-y-0 lg:py-1.5" : ""}`}>
                <div className={`flex items-start gap-2 ${t.branchMuted}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
                    <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.8"/>
                    <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.8"/>
                  </svg>
                  <span className="min-w-0 break-keep leading-5">{branchInfo.address}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4">
                  <a
                    href={`tel:${branchInfo.phone}`}
                    className={`inline-flex min-h-11 items-center gap-1.5 font-semibold hover:underline ${theme === "light" ? "text-[#B71C2B]" : "text-[#FF929C]"}`}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.8"/>
                    </svg>
                    전화 문의
                  </a>
                  <button
                    type="button"
                    aria-expanded={showHours}
                    aria-controls={hoursId}
                    onClick={() => setShowHours((open) => !open)}
                    className={`inline-flex min-h-11 items-center gap-1.5 ${t.branchLink} transition`}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
                      <path d="M12 8v4l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                    운영시간 확인
                  </button>
                </div>
              </div>
              <p id={hoursId} hidden={!showHours} className={`mt-2 break-keep text-xs leading-5 ${t.heading}`}>{form.branch} · {branchData[form.branch].hours}</p></>}
            </div>

            {/* 희망 날짜 / 시간 */}
            <div className="booking-fields grid gap-3">
              <div className="min-w-0">
                <label htmlFor={dateId} className={t.label}>희망 날짜 <span className="text-[#D01E2E]">*</span></label>
                <div className="relative">
                  <input
                    id={dateId}
                    required
                    type="date" disabled={!form.branch}
                    min={getToday()}
                    value={form.reservation_date}
                    onChange={(e) => handleDateChange(e.target.value)}
                    style={{ colorScheme: t.colorScheme }}
                    className={t.input + " block h-12 min-w-0 max-w-full cursor-pointer py-0 " + (!form.reservation_date ? "[&::-webkit-datetime-edit]:opacity-0" : "")}
                  />
                  {!form.reservation_date && (
                    <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center opacity-75">{form.branch ? "날짜 선택" : "지점 선택 후 이용"}</span>
                  )}
                </div>
              </div>
              <div className="min-w-0">
                <label htmlFor={timeId} className={t.label}>희망 시간 <span aria-hidden="true" className="text-[#D01E2E]">*</span></label>
                <select
                  id={timeId}
                  required
                  value={form.reservation_time}
                  onChange={(e) => setForm({ ...form, reservation_time: e.target.value })}
                  style={{ colorScheme: t.colorScheme }}
                  className={t.input + " block h-12 min-w-0 max-w-full py-0"}
                  disabled={times.length === 0}
                >
                  <option value="">{form.reservation_date ? "시간 선택" : "날짜 선택 후 이용"}</option>
                  {times.map((ti) => (
                    <option key={ti}>{ti}</option>
                  ))}
                </select>
              </div>
            </div>
            {/* 이름 / 연락처 */}
            <div className="booking-fields grid gap-3">
              <div>
                <label htmlFor={fieldId + "-name"} className={t.label}>이름 <span className="text-[#D01E2E]">*</span></label>
                <input
                  required
                  id={fieldId + "-name"} autoComplete="name" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="이름 입력"
                  className={t.input}
                />
              </div>
              <div>
                <label htmlFor={fieldId + "-phone"} className={t.label}>연락처 <span className="text-[#D01E2E]">*</span></label>
                <input
                  required
                  type="tel"
                  id={fieldId + "-phone"} autoComplete="tel" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="010-0000-0000"
                  className={t.input}
                />
              </div>
            </div>


            {/* 운동 목적 */}
            <div>
              <label className={t.label}>운동 목적 <span className={`${t.muted} font-normal`}>(선택)</span></label>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((g) => {
                  const active = form.goal === g;
                  return (
                    <button
                      key={g} aria-pressed={active}
                      type="button"
                      onClick={() => setForm({ ...form, goal: active ? "" : g })}
                      className={`min-h-11 rounded-full px-3 py-2 text-[13px] font-bold transition ${compactDesktop ? "lg:px-3 lg:py-1.5" : ""} ${
                        active ? "bg-[#D01E2E] text-white" : t.goalDefault
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 문의사항 */}
            <div>
              <label htmlFor={fieldId + "-message"} className={t.label}>문의사항 <span className={`${t.muted} font-normal`}>(선택)</span></label>
              <textarea
                rows={3}
                id={fieldId + "-message"} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="궁금한 점을 남겨주세요."
                className={t.input + " resize-none"}
              />
            </div>

            {/* 에러 메시지 */}
            {error && (
              <p className="rounded-[6px] bg-[#D01E2E]/10 border border-[#D01E2E]/30 px-4 py-3 text-[13px] text-[#D01E2E]">
                {error}
              </p>
            )}

            {/* 체험 결제 안내 */}
            {reservationType === "일일 체험" && (
              <p className={`text-[12px] ${t.muted} leading-5`}>
                회원권을 등록하지 않아도 체험만 하실 수 있어요.
              </p>
            )}

            {/* 제출 버튼 */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full rounded-[6px] bg-[#D01E2E] py-4 text-[15px] font-black tracking-tight text-white transition hover:bg-[#B71C2B] disabled:opacity-50 disabled:cursor-not-allowed ${compactDesktop ? "lg:py-3" : ""}`}
            >
              {loading
                ? "접수 중..."
                : reservationType === "방문 상담"
                ? "방문 상담 예약"
                : "원데이 체험 예약"}
            </button>

            <p className={`text-center text-[12px] ${t.muted}`}>
              신청 후 지점에서 전화나 문자로 예약을 확정해 드립니다.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
