import { LanguageCode } from '../types/astrology';

const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

export function formatNumber(input: string | number, lang: LanguageCode): string {
  return lang === 'bn' ? toBengaliDigits(input) : String(input);
}

export interface LocalDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  second: number; // 0-59
}

export function getLocalDateParts(date: Date, timeZone: string): LocalDateParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  }
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour === '24' ? '0' : map.hour),
    minute: Number(map.minute),
    second: Number(map.second),
  };
}

export function getLocalDateString(date: Date, timeZone: string): string {
  const { year, month, day } = getLocalDateParts(date, timeZone);
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

/**
 * Converts a wall-clock date/time in an IANA timezone to a UTC Date,
 * accurately handling timezone offsets and Daylight Saving Time (DST).
 */
export function zonedDateTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
  timeZone: string
): Date {
  const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, second, 0);
  let guess = targetAsUtc;

  for (let i = 0; i < 3; i++) {
    const parts = getLocalDateParts(new Date(guess), timeZone);
    const actualAsUtc = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second,
      0
    );
    const diff = targetAsUtc - actualAsUtc;
    if (diff === 0) break;
    guess += diff;
  }

  return new Date(guess);
}

export function zonedMidnightToUtc(dateStr: string, timeZone: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return zonedDateTimeToUtc(y, m, d, 0, 0, 0, timeZone);
}

export function addDaysToDateStr(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function getFirstWeekdayOfMonth(year: number, month: number): number {
  // 0 = Sunday ... 6 = Saturday
  return new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
}

const BN_MONTHS = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];

const EN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const BN_WEEKDAYS = [
  'রবিবার',
  'সোমবার',
  'মঙ্গলবার',
  'বুধবার',
  'বৃহস্পতিবার',
  'শুক্রবার',
  'শনিবার',
];

const BN_WEEKDAYS_SHORT = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];
const EN_WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const EN_WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function getWeekdayNamesShort(lang: LanguageCode): string[] {
  return lang === 'bn' ? BN_WEEKDAYS_SHORT : EN_WEEKDAYS_SHORT;
}

export function getMonthTitle(year: number, month: number, lang: LanguageCode): string {
  if (lang === 'bn') {
    return `${BN_MONTHS[month - 1]} ${toBengaliDigits(year)}`;
  }
  return `${EN_MONTHS[month - 1]} ${year}`;
}

export function formatTime(
  date: Date,
  timeZone: string,
  lang: LanguageCode,
  includeSeconds = false
): string {
  const parts = getLocalDateParts(date, timeZone);
  const hour24 = parts.hour;
  const isPm = hour24 >= 12;
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

  const hh = String(hour12).padStart(2, '0');
  const mm = String(parts.minute).padStart(2, '0');
  const ss = String(parts.second).padStart(2, '0');

  const timeCore = includeSeconds ? `${hh}:${mm}:${ss}` : `${hh}:${mm}`;

  if (lang === 'bn') {
    const period = isPm ? 'PM' : 'AM';
    return `${toBengaliDigits(timeCore)} ${period}`;
  }
  return `${timeCore} ${isPm ? 'PM' : 'AM'}`;
}

export function formatDateLong(date: Date, timeZone: string, lang: LanguageCode): string {
  const parts = getLocalDateParts(date, timeZone);
  const weekdayIndex = new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).getUTCDay();

  if (lang === 'bn') {
    return `${BN_WEEKDAYS[weekdayIndex]}, ${toBengaliDigits(parts.day)} ${BN_MONTHS[parts.month - 1]} ${toBengaliDigits(parts.year)}`;
  }
  return `${EN_WEEKDAYS[weekdayIndex]}, ${parts.day} ${EN_MONTHS[parts.month - 1]} ${parts.year}`;
}

export function formatDateShort(date: Date, timeZone: string, lang: LanguageCode): string {
  const parts = getLocalDateParts(date, timeZone);
  if (lang === 'bn') {
    return `${toBengaliDigits(parts.day)} ${BN_MONTHS[parts.month - 1]}`;
  }
  return `${EN_MONTHS[parts.month - 1].slice(0, 3)} ${parts.day}`;
}

export function formatDateStrLong(dateStr: string, timeZone: string, lang: LanguageCode): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcMidday = zonedDateTimeToUtc(y, m, d, 12, 0, 0, timeZone);
  return formatDateLong(utcMidday, timeZone, lang);
}

export function formatDurationRemaining(target: Date, now: Date, lang: LanguageCode): string {
  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalMinutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (lang === 'bn') {
    if (hours === 0) {
      return `${toBengaliDigits(minutes)} মিনিট বাকি`;
    }
    return `${toBengaliDigits(hours)} ঘণ্টা ${toBengaliDigits(minutes)} মিনিট বাকি`;
  }
  if (hours === 0) {
    return `${minutes}m remaining`;
  }
  return `${hours}h ${minutes}m remaining`;
}
