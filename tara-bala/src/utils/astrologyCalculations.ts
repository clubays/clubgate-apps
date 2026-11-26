import { AyanamsaType } from '../types/astrology';

export const NAKSHATRA_SPAN_DEGREES = 360 / 27; // 13.333333333333334° (13°20')
export const PADA_SPAN_DEGREES = NAKSHATRA_SPAN_DEGREES / 4; // 3.3333333333333335° (3°20')

/**
 * Mean Ayanamsa values at J2000.0 (2000-01-01 12:00 TT, JD 2451545.0) in degrees.
 * - Lahiri (Chitra Paksha): 23° 51' 25.5324" (Indian Astronomical Ephemeris / Swiss Ephemeris)
 * - Raman (B.V. Raman): 22° 24' 53.0"
 * - KP (Krishnamurti): 23° 45' 28.0"
 * - Fagan-Bradley: 24° 44' 11.6"
 */
const J2000_MEAN_AYANAMSA: Record<AyanamsaType, number> = {
  lahiri: 23 + 51 / 60 + 25.5324 / 3600,
  raman: 22 + 24 / 60 + 53.0 / 3600,
  kp: 23 + 45 / 60 + 28.0 / 3600,
  fagan_bradley: 24 + 44 / 60 + 11.6 / 3600,
};

export const AYANAMSA_LABELS: Record<AyanamsaType, { bn: string; en: string }> = {
  lahiri: { bn: 'লাহিড়ী (চিত্রপক্ষ — প্রামাণ্য)', en: 'Lahiri (Chitra Paksha — Standard)' },
  raman: { bn: 'বি. ভি. রমন', en: 'B. V. Raman' },
  kp: { bn: 'কৃষ্ণমূর্তি (KP)', en: 'Krishnamurti (KP)' },
  fagan_bradley: { bn: 'ফ্যাগান-ব্র্যাডলি', en: 'Fagan-Bradley' },
};

export function normalizeDegrees(degrees: number): number {
  const mod = degrees % 360;
  return mod < 0 ? mod + 360 : mod;
}

/**
 * Returns signed shortest angular difference (a - b) in [-180, 180).
 */
export function shortestSignedAngleDiff(a: number, b: number): number {
  let diff = normalizeDegrees(a - b);
  if (diff >= 180) diff -= 360;
  return diff;
}

/**
 * Computes Ayanamsa in degrees for a given Terrestrial Time day offset from J2000.0
 * and optional nutation in longitude (dpsi in arcseconds) for true ayanamsa.
 */
export function calculateAyanamsaFromTT(
  ttDaysSinceJ2000: number,
  ayanamsaType: AyanamsaType,
  nutationArcsec = 0
): number {
  const T = ttDaysSinceJ2000 / 36525.0;
  // General precession in longitude (IAU 2006 / Capitaine et al.) in arcseconds
  const precessionArcsec = 5028.796195 * T + 1.1054348 * T * T - 0.00007964 * T * T * T;
  const meanAyanamsa = J2000_MEAN_AYANAMSA[ayanamsaType] + precessionArcsec / 3600.0;
  return meanAyanamsa + nutationArcsec / 3600.0;
}

export function tropicalToSidereal(tropicalLon: number, ayanamsaDeg: number): number {
  return normalizeDegrees(tropicalLon - ayanamsaDeg);
}

export function getNakshatraIndexFromLongitude(siderealLon: number): number {
  const norm = normalizeDegrees(siderealLon);
  return Math.floor(norm / NAKSHATRA_SPAN_DEGREES) % 27;
}

export function getPadaFromLongitude(siderealLon: number): 1 | 2 | 3 | 4 {
  const norm = normalizeDegrees(siderealLon);
  const posInNakshatra = norm % NAKSHATRA_SPAN_DEGREES;
  const pada = Math.floor(posInNakshatra / PADA_SPAN_DEGREES) + 1;
  return Math.min(4, Math.max(1, pada)) as 1 | 2 | 3 | 4;
}

export function getProgressInNakshatra(siderealLon: number): {
  degreeInNakshatra: number;
  progressPercent: number;
} {
  const norm = normalizeDegrees(siderealLon);
  const degreeInNakshatra = norm % NAKSHATRA_SPAN_DEGREES;
  const progressPercent = (degreeInNakshatra / NAKSHATRA_SPAN_DEGREES) * 100;
  return { degreeInNakshatra, progressPercent };
}

export function formatDegreesDms(degrees: number): string {
  const norm = normalizeDegrees(degrees);
  const d = Math.floor(norm);
  const remMin = (norm - d) * 60;
  const m = Math.floor(remMin);
  const s = Math.round((remMin - m) * 60);
  const finalM = s === 60 ? m + 1 : m;
  const finalS = s === 60 ? 0 : s;
  return `${d}° ${String(finalM).padStart(2, '0')}' ${String(finalS).padStart(2, '0')}"`;
}
