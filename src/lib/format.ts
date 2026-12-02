const TZ = "Asia/Ho_Chi_Minh";

const dateFmt = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: TZ,
});
const weekdayFmt = new Intl.DateTimeFormat("vi-VN", { weekday: "long", timeZone: TZ });
const timeFmt = new Intl.DateTimeFormat("vi-VN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: TZ,
});

/** 10/01/2027 */
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));
/** Chủ Nhật */
export const formatWeekday = (iso: string) => {
  const w = weekdayFmt.format(new Date(iso));
  return w.charAt(0).toUpperCase() + w.slice(1);
};
/** 17:30 */
export const formatTime = (iso: string) => timeFmt.format(new Date(iso));
/** 10 · 01 · 2027 */
export const formatDateDots = (iso: string) => formatDate(iso).replaceAll("/", " · ");
