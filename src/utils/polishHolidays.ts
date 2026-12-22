// Polish public holidays, worked out rather than listed, so no year has to be
// added by hand. Kept out of src/content/availability.ts on purpose: the daily
// calendar task rewrites that file, and this rule must survive every rewrite.

/** Fixed-date holidays as MM-DD. 24 December has been one since 2025. */
const FIXED = new Set([
  '01-01', '01-06', '05-01', '05-03', '08-15', '11-01', '11-11', '12-24', '12-25', '12-26',
]);

/** Days after Easter Sunday: Easter, Easter Monday, Pentecost, Corpus Christi. */
const AFTER_EASTER = [0, 1, 49, 60];

/** Easter Sunday in the Gregorian calendar (Meeus/Jones/Butcher). */
export const easterSunday = (year: number): Date => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
};

export const isPolishPublicHoliday = (date: string): boolean => {
  if (FIXED.has(date.slice(5))) return true;
  const easter = easterSunday(Number(date.slice(0, 4)));
  const daysAfter = Math.round((Date.parse(`${date}T00:00:00Z`) - easter.getTime()) / 86_400_000);
  return AFTER_EASTER.includes(daysAfter);
};
