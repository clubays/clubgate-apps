import { describe, expect, it } from 'vitest';
import { NAKSHATRAS, VISHAKHA_INDEX } from '../data/nakshatras';
import { TARA_CATEGORIES } from '../data/taraCategories';
import { computeMoonSiderealLongitude } from '../services/astronomyService';
import {
  getDailyForecast,
  getDayNakshatraTimeline,
  getNakshatraStateAt,
} from '../services/nakshatraService';
import { getTaraRecommendations } from '../services/recommendationService';
import {
  calculateTaraNumber,
  getAllNakshatrasByTara,
  getTaraCategory,
} from '../services/taraBalaService';
import {
  getNakshatraIndexFromLongitude,
  NAKSHATRA_SPAN_DEGREES,
} from '../utils/astrologyCalculations';
import {
  addDaysToDateStr,
  getLocalDateString,
  zonedDateTimeToUtc,
  zonedMidnightToUtc,
} from '../utils/dateTime';

describe('27 Nakshatras and 9 Tara Categories', () => {
  it('defines exactly 27 Nakshatras spanning 360 degrees at 13°20\' each', () => {
    expect(NAKSHATRAS).toHaveLength(27);
    expect(NAKSHATRA_SPAN_DEGREES).toBeCloseTo(360 / 27, 10);
    expect(NAKSHATRAS[0].nameEn).toBe('Ashwini');
    expect(NAKSHATRAS[15].nameEn).toBe('Vishakha');
    expect(NAKSHATRAS[15].index).toBe(VISHAKHA_INDEX);
    expect(NAKSHATRAS[26].nameEn).toBe('Revati');
    expect(NAKSHATRAS[26].endDegree).toBeCloseTo(360, 10);
  });

  it('maps longitudes to Nakshatra indices accurately including 0°/360° wraparound', () => {
    expect(getNakshatraIndexFromLongitude(0)).toBe(0);
    expect(getNakshatraIndexFromLongitude(13.33)).toBe(0);
    expect(getNakshatraIndexFromLongitude(13.34)).toBe(1);
    expect(getNakshatraIndexFromLongitude(200)).toBe(15); // Vishakha starts at 200°00'
    expect(getNakshatraIndexFromLongitude(359.99)).toBe(26);
    expect(getNakshatraIndexFromLongitude(360)).toBe(0);
  });

  it('maps all 9 Tara categories with exact Bengali labels and auspiciousness levels', () => {
    expect(TARA_CATEGORIES[1].auspiciousness).toBe('mixed');
    expect(TARA_CATEGORIES[1].auspiciousnessLabelBn).toBe('মিশ্র');
    expect(TARA_CATEGORIES[2].auspiciousness).toBe('extremely_auspicious');
    expect(TARA_CATEGORIES[2].auspiciousnessLabelBn).toBe('অত্যন্ত শুভ');
    expect(TARA_CATEGORIES[3].auspiciousness).toBe('inauspicious');
    expect(TARA_CATEGORIES[3].auspiciousnessLabelBn).toBe('অশুভ');
    expect(TARA_CATEGORIES[4].auspiciousness).toBe('auspicious');
    expect(TARA_CATEGORIES[4].auspiciousnessLabelBn).toBe('শুভ');
    expect(TARA_CATEGORIES[5].auspiciousness).toBe('inauspicious');
    expect(TARA_CATEGORIES[6].auspiciousness).toBe('extremely_auspicious');
    expect(TARA_CATEGORIES[7].auspiciousness).toBe('highly_inauspicious');
    expect(TARA_CATEGORIES[7].auspiciousnessLabelBn).toBe('অত্যন্ত অশুভ');
    expect(TARA_CATEGORIES[8].auspiciousness).toBe('auspicious');
    expect(TARA_CATEGORIES[9].auspiciousness).toBe('extremely_auspicious');
  });
});

describe('Tara Bala Formula and Vishakha Classification', () => {
  it('verifies the exact Vishakha-to-Nakshatra classification for all 27 Nakshatras', () => {
    const expectedByTara: Record<number, string[]> = {
      1: ['Vishakha', 'Purva Bhadrapada', 'Punarvasu'],
      2: ['Anuradha', 'Uttara Bhadrapada', 'Pushya'],
      3: ['Jyeshtha', 'Revati', 'Ashlesha'],
      4: ['Mula', 'Ashwini', 'Magha'],
      5: ['Purva Ashadha', 'Bharani', 'Purva Phalguni'],
      6: ['Uttara Ashadha', 'Krittika', 'Uttara Phalguni'],
      7: ['Shravana', 'Rohini', 'Hasta'],
      8: ['Dhanishtha', 'Mrigashira', 'Chitra'],
      9: ['Shatabhisha', 'Ardra', 'Swati'],
    };

    const grouped = getAllNakshatrasByTara(VISHAKHA_INDEX);
    expect(grouped).toHaveLength(9);

    for (const group of grouped) {
      const names = group.nakshatras.map((n) => n.nameEn);
      expect(names).toEqual(expectedByTara[group.tara.number]);
    }
  });

  it('computes Tara formula consistently across wraparound for every birth Nakshatra', () => {
    for (let birth = 0; birth < 27; birth++) {
      // Birth Nakshatra itself is always Tara 1 (Janma)
      expect(calculateTaraNumber(birth, birth)).toBe(1);
      // Next Nakshatra is Tara 2 (Sampat)
      expect(calculateTaraNumber((birth + 1) % 27, birth)).toBe(2);
      // 26th step (Swati relative to Vishakha) is Tara 9 (Parama Mitra)
      expect(calculateTaraNumber((birth + 26) % 27, birth)).toBe(9);

      const all27 = Array.from({ length: 27 }, (_, curr) => getTaraCategory(curr, birth).number);
      for (let t = 1; t <= 9; t++) {
        expect(all27.filter((x) => x === t)).toHaveLength(3);
      }
    }
  });
});

describe('Astronomical Moon Calculation & Nakshatra Boundary Transitions', () => {
  it('calculates exact Nakshatra start and end times that bracket the Moon precisely', () => {
    const sampleDate = new Date('2026-11-13T12:00:00Z');
    const state = getNakshatraStateAt(sampleDate, 'lahiri');

    expect(state.startTime.getTime()).toBeLessThan(sampleDate.getTime());
    expect(state.endTime.getTime()).toBeGreaterThan(sampleDate.getTime());

    // 2 seconds before endTime must still be current Nakshatra
    const justBeforeEnd = new Date(state.endTime.getTime() - 2000);
    const beforeState = getNakshatraStateAt(justBeforeEnd, 'lahiri');
    expect(beforeState.currentNakshatra.index).toBe(state.currentNakshatra.index);

    // 2 seconds after endTime must be the next Nakshatra
    const justAfterEnd = new Date(state.endTime.getTime() + 2000);
    const afterState = getNakshatraStateAt(justAfterEnd, 'lahiri');
    expect(afterState.currentNakshatra.index).toBe(state.nextNakshatra.index);
  });

  it('respects configurable Ayanamsa systems', () => {
    const date = new Date('2026-11-13T12:00:00Z');
    const lahiri = computeMoonSiderealLongitude(date, 'lahiri');
    const raman = computeMoonSiderealLongitude(date, 'raman');
    const kp = computeMoonSiderealLongitude(date, 'kp');
    const fagan = computeMoonSiderealLongitude(date, 'fagan_bradley');

    expect(lahiri.ayanamsaDegrees).toBeGreaterThan(24.2);
    expect(lahiri.ayanamsaDegrees).toBeLessThan(24.3);
    expect(raman.siderealLongitude).not.toBeCloseTo(lahiri.siderealLongitude, 2);
    expect(kp.siderealLongitude).not.toBeCloseTo(lahiri.siderealLongitude, 2);
    expect(fagan.siderealLongitude).not.toBeCloseTo(lahiri.siderealLongitude, 2);
  });
});

describe('Timezone, DST, Date Changes & Midnight Transitions', () => {
  it('handles Asia/Kolkata and DST-observing timezones accurately', () => {
    // 2026-11-01 in America/New_York is Fall Back DST day (25-hour local day)
    const dstStart = zonedMidnightToUtc('2026-11-01', 'America/New_York');
    const dstEnd = zonedMidnightToUtc('2026-11-02', 'America/New_York');
    const hoursDiff = (dstEnd.getTime() - dstStart.getTime()) / 3600_000;
    expect(hoursDiff).toBe(25);

    // 2026-03-08 in America/New_York is Spring Forward DST day (23-hour local day)
    const springStart = zonedMidnightToUtc('2026-03-08', 'America/New_York');
    const springEnd = zonedMidnightToUtc('2026-03-09', 'America/New_York');
    expect((springEnd.getTime() - springStart.getTime()) / 3600_000).toBe(23);

    // Asia/Kolkata midnight is always 18:30 UTC of the prior UTC day
    const kolkataMidnight = zonedMidnightToUtc('2026-11-13', 'Asia/Kolkata');
    expect(kolkataMidnight.toISOString()).toBe('2026-11-12T18:30:00.000Z');
    expect(getLocalDateString(kolkataMidnight, 'Asia/Kolkata')).toBe('2026-11-13');
  });

  it('produces contiguous timeline segments across midnight with zero gaps or overlaps', () => {
    const dateStr = '2026-11-13';
    const timeZone = 'Asia/Kolkata';
    const segments = getDayNakshatraTimeline(dateStr, timeZone, 'lahiri', VISHAKHA_INDEX);

    expect(segments.length).toBeGreaterThanOrEqual(1);
    const expectedStart = zonedMidnightToUtc(dateStr, timeZone).getTime();
    const expectedEnd = zonedMidnightToUtc(addDaysToDateStr(dateStr, 1), timeZone).getTime();

    expect(segments[0].startTime.getTime()).toBe(expectedStart);
    expect(segments[0].startsAtMidnight).toBe(true);
    expect(segments[segments.length - 1].endTime.getTime()).toBe(expectedEnd);
    expect(segments[segments.length - 1].endsAtMidnight).toBe(true);

    for (let i = 1; i < segments.length; i++) {
      expect(segments[i].startTime.getTime()).toBe(segments[i - 1].endTime.getTime());
    }
  });

  it('updates forecast correctly when date changes', () => {
    const day1 = getDailyForecast('2026-11-13', 'Asia/Kolkata', 'lahiri', VISHAKHA_INDEX);
    const day2 = getDailyForecast('2026-11-15', 'Asia/Kolkata', 'lahiri', VISHAKHA_INDEX);
    expect(day1.primaryNakshatra.index).not.toBe(day2.primaryNakshatra.index);
  });

  it('handles UTC instant conversion cleanly near midnight', () => {
    const beforeMidnight = zonedDateTimeToUtc(2026, 11, 13, 23, 59, 0, 'Asia/Kolkata');
    const afterMidnight = zonedDateTimeToUtc(2026, 11, 14, 0, 1, 0, 'Asia/Kolkata');
    expect(getLocalDateString(beforeMidnight, 'Asia/Kolkata')).toBe('2026-11-13');
    expect(getLocalDateString(afterMidnight, 'Asia/Kolkata')).toBe('2026-11-14');
  });
});

describe('Recommendation & Business Guidance Completeness', () => {
  it('provides 7 life categories and all 11 business activities for every Tara 1..9', () => {
    for (let t = 1; t <= 9; t++) {
      const rec = getTaraRecommendations(t as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9);
      expect(rec.recommendedBn.length).toBeGreaterThanOrEqual(2);
      expect(rec.avoidBn.length).toBeGreaterThanOrEqual(2);
      expect(rec.categories).toHaveLength(7);
      expect(rec.businessActivities).toHaveLength(11);
    }
  });
});
