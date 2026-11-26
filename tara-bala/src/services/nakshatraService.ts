import { getNakshatraByIndex } from '../data/nakshatras';
import {
  AyanamsaType,
  DailyForecastItem,
  NakshatraState,
  TimelineSegment,
} from '../types/astrology';
import { NAKSHATRA_SPAN_DEGREES, normalizeDegrees } from '../utils/astrologyCalculations';
import {
  addDaysToDateStr,
  zonedDateTimeToUtc,
  zonedMidnightToUtc,
} from '../utils/dateTime';
import { findNakshatraBoundaryTime, getMoonPositionSnapshot } from './astronomyService';
import { getTaraCategory } from './taraBalaService';
import { getTaraRecommendations } from './recommendationService';

/**
 * Computes full current Nakshatra state including exact start & end times.
 */
export function getNakshatraStateAt(date: Date, ayanamsa: AyanamsaType): NakshatraState {
  const position = getMoonPositionSnapshot(date, ayanamsa);
  const currentNakshatra = getNakshatraByIndex(position.nakshatraIndex);
  const nextNakshatra = getNakshatraByIndex(position.nakshatraIndex + 1);

  const startBoundaryLon = normalizeDegrees(currentNakshatra.index * NAKSHATRA_SPAN_DEGREES);
  const endBoundaryLon = normalizeDegrees((currentNakshatra.index + 1) * NAKSHATRA_SPAN_DEGREES);

  const startTime = findNakshatraBoundaryTime(date, startBoundaryLon, 'backward', ayanamsa);
  const endTime = findNakshatraBoundaryTime(date, endBoundaryLon, 'forward', ayanamsa);

  return {
    currentNakshatra,
    nextNakshatra,
    startTime,
    endTime,
    position,
    lastUpdated: new Date(),
    isStale: position.isFallback,
    error: position.errorMessage,
  };
}

/**
 * Generates an exact astronomical timeline of Moon Nakshatra & Tara transitions
 * within a single local calendar day (`dateStr` in `timeZone`), including DST days.
 */
export function getDayNakshatraTimeline(
  dateStr: string,
  timeZone: string,
  ayanamsa: AyanamsaType,
  birthNakshatraIndex: number,
  now: Date = new Date()
): TimelineSegment[] {
  const dayStart = zonedMidnightToUtc(dateStr, timeZone);
  const nextDateStr = addDaysToDateStr(dateStr, 1);
  const dayEnd = zonedMidnightToUtc(nextDateStr, timeZone);

  const segments: TimelineSegment[] = [];
  let cursorMs = dayStart.getTime();
  const dayEndMs = dayEnd.getTime();
  const nowMs = now.getTime();

  // Safety guard: at most 4 Nakshatras can occur in a 25-hour DST day
  for (let i = 0; i < 5 && cursorMs < dayEndMs; i++) {
    // Sample 1 second inside interval to avoid sitting directly on an exact boundary
    const probeDate = new Date(Math.min(cursorMs + 1000, dayEndMs - 1));
    const snapshot = getMoonPositionSnapshot(probeDate, ayanamsa);
    const nakshatra = getNakshatraByIndex(snapshot.nakshatraIndex);
    const endBoundaryLon = normalizeDegrees((nakshatra.index + 1) * NAKSHATRA_SPAN_DEGREES);
    const exactEnd = findNakshatraBoundaryTime(probeDate, endBoundaryLon, 'forward', ayanamsa);

    const segEndMs = Math.min(exactEnd.getTime(), dayEndMs);
    const segStart = new Date(cursorMs);
    const segEnd = new Date(segEndMs);
    const tara = getTaraCategory(nakshatra.index, birthNakshatraIndex);

    segments.push({
      startTime: segStart,
      endTime: segEnd,
      nakshatra,
      tara,
      isCurrent: nowMs >= cursorMs && nowMs < segEndMs,
      startsAtMidnight: cursorMs === dayStart.getTime(),
      endsAtMidnight: segEndMs === dayEndMs,
    });

    cursorMs = segEndMs;
  }

  return segments;
}

/**
 * Computes a complete DailyForecastItem for a specific local calendar date (`YYYY-MM-DD`).
 * Uses the Moon's Nakshatra at local sunrise/morning (06:00 AM) or longest segment as primary,
 * matching standard Vedic Panchang convention while preserving all day segments.
 */
export function getDailyForecast(
  dateStr: string,
  timeZone: string,
  ayanamsa: AyanamsaType,
  birthNakshatraIndex: number,
  now: Date = new Date()
): DailyForecastItem {
  const segments = getDayNakshatraTimeline(
    dateStr,
    timeZone,
    ayanamsa,
    birthNakshatraIndex,
    now
  );

  const [y, m, d] = dateStr.split('-').map(Number);
  const localMorningUtc = zonedDateTimeToUtc(y, m, d, 6, 0, 0, timeZone);
  const morningTimeMs = localMorningUtc.getTime();
  const dateUtcNoon = zonedDateTimeToUtc(y, m, d, 12, 0, 0, timeZone);

  const primarySeg =
    segments.find(
      (seg) => morningTimeMs >= seg.startTime.getTime() && morningTimeMs < seg.endTime.getTime()
    ) || segments[0];

  const recs = getTaraRecommendations(primarySeg.tara.number);

  return {
    dateStr,
    dateUtcNoon,
    primaryNakshatra: primarySeg.nakshatra,
    primaryTara: primarySeg.tara,
    segments,
    shortRecommendationBn: recs.recommendedBn[0] ?? primarySeg.tara.shortDescBn,
    shortRecommendationEn: recs.recommendedEn[0] ?? primarySeg.tara.shortDescEn,
  };
}

export function getMultiDayForecast(
  startDateStr: string,
  daysCount: number,
  timeZone: string,
  ayanamsa: AyanamsaType,
  birthNakshatraIndex: number,
  now: Date = new Date()
): DailyForecastItem[] {
  const list: DailyForecastItem[] = [];
  for (let i = 0; i < daysCount; i++) {
    const dateStr = addDaysToDateStr(startDateStr, i);
    list.push(getDailyForecast(dateStr, timeZone, ayanamsa, birthNakshatraIndex, now));
  }
  return list;
}
