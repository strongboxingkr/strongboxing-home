const firstDate = "2027-01-04";
const lastDate = "2027-02-26";
const dateFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });
const labelFormat = new Intl.DateTimeFormat("ko-KR", { timeZone: "UTC", month: "long", day: "numeric", weekday: "short" });

export const winterTimes = ["10:00", "11:00"];

export function winterDates(now = new Date()) {
  const today = dateFormat.format(now);
  const dates: { value: string; label: string }[] = [];
  for (const day = new Date(firstDate); day.toISOString().slice(0, 10) <= lastDate; day.setUTCDate(day.getUTCDate() + 1)) {
    const value = day.toISOString().slice(0, 10);
    if (value < today || day.getUTCDay() === 0 || day.getUTCDay() === 6) continue;
    dates.push({ value, label: labelFormat.format(day) });
  }
  return dates;
}

export function winterSlotIsAvailable(date: string, time: string, now = new Date()) {
  return winterTimes.includes(time) && winterDates(now).some((day) => day.value === date) &&
    new Date(date + "T" + time + ":00+09:00") > now;
}