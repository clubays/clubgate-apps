import * as Astronomy from 'astronomy-engine';
import { AyanamsaType, MoonPositionSnapshot } from '../types/astrology';
import {
  calculateAyanamsaFromTT,
  getNakshatraIndexFromLongitude,
  getPadaFromLongitude,
  getProgressInNakshatra,
  normalizeDegrees,
  shortestSignedAngleDiff,
  tropicalToSidereal,
} from '../utils/astrologyCalculations';

let lastSuccessfulSnapshot: MoonPositionSnapshot | null = null;
let lastSuccessfulTimestamp: Date | null = null;

/**
 * Pure ephemeris lookup for the Moon's sidereal longitude at a given UTC Date.
 */
export function computeMoonSiderealLongitude(
  date: Date,
  ayanamsa: AyanamsaType
): {
  tropicalLongitude: number;
  siderealLongitude: number;
  ayanamsaDegrees: number;
} {
  const astroTime = Astronomy.MakeTime(date);
  const geoMoon = Astronomy.EclipticGeoMoon(astroTime);
  const tilt = Astronomy.e_tilt(astroTime);

  const tropicalLongitude = normalizeDegrees(geoMoon.lon);
  const ayanamsaDegrees = calculateAyanamsaFromTT(astroTime.tt, ayanamsa, tilt.dpsi);
  const siderealLongitude = tropicalToSidereal(tropicalLongitude, ayanamsaDegrees);

  return {
    tropicalLongitude,
    siderealLongitude,
    ayanamsaDegrees,
  };
}

/**
 * Returns full Moon position snapshot with graceful fallback metadata if ephemeris fails.
 */
export function getMoonPositionSnapshot(
  date: Date,
  ayanamsa: AyanamsaType
): MoonPositionSnapshot {
  try {
    const { tropicalLongitude, siderealLongitude, ayanamsaDegrees } =
      computeMoonSiderealLongitude(date, ayanamsa);

    const nakshatraIndex = getNakshatraIndexFromLongitude(siderealLongitude);
    const pada = getPadaFromLongitude(siderealLongitude);
    const { degreeInNakshatra, progressPercent } = getProgressInNakshatra(siderealLongitude);

    const snapshot: MoonPositionSnapshot = {
      timestamp: date,
      tropicalLongitude,
      siderealLongitude,
      ayanamsaDegrees,
      nakshatraIndex,
      pada,
      degreeInNakshatra,
      progressPercent,
      isFallback: false,
    };

    lastSuccessfulSnapshot = snapshot;
    lastSuccessfulTimestamp = date;
    return snapshot;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Ephemeris calculation error';
    if (lastSuccessfulSnapshot) {
      return {
        ...lastSuccessfulSnapshot,
        isFallback: true,
        errorMessage: message,
      };
    }
    throw new Error(`Astronomical calculation unavailable: ${message}`);
  }
}

export function getLastSuccessfulUpdate(): Date | null {
  return lastSuccessfulTimestamp;
}

/**
 * Finds the exact UTC Date when the Moon crosses `targetSiderealLon`
 * searching either backward or forward from `referenceDate`.
 */
export function findNakshatraBoundaryTime(
  referenceDate: Date,
  targetSiderealLon: number,
  direction: 'backward' | 'forward',
  ayanamsa: AyanamsaType
): Date {
  const STEP_MS = 3600 * 1000; // 1 hour
  const MAX_STEPS = 48; // Moon takes ~24h per 13.33° Nakshatra

  const evalDiff = (ms: number): number => {
    const { siderealLongitude } = computeMoonSiderealLongitude(new Date(ms), ayanamsa);
    return shortestSignedAngleDiff(siderealLongitude, targetSiderealLon);
  };

  let loMs: number;
  let hiMs: number;

  const refMs = referenceDate.getTime();
  const refDiff = evalDiff(refMs);

  if (direction === 'backward') {
    if (Math.abs(refDiff) < 1e-7) {
      return new Date(refMs);
    }
    let currMs = refMs;
    let found = false;
    for (let i = 1; i <= MAX_STEPS; i++) {
      const prevMs = refMs - i * STEP_MS;
      const d = evalDiff(prevMs);
      if (d <= 0) {
        loMs = prevMs;
        hiMs = currMs;
        found = true;
        break;
      }
      currMs = prevMs;
    }
    if (!found) {
      loMs = refMs - MAX_STEPS * STEP_MS;
      hiMs = refMs;
    }
  } else {
    if (refDiff >= 0 && refDiff < 0.0001) {
      // Already crossed by a negligible fraction; still search slightly ahead if needed,
      // though for end boundary refDiff is ~ -13.33° to 0°.
      return new Date(refMs);
    }
    let prevMs = refMs;
    let found = false;
    for (let i = 1; i <= MAX_STEPS; i++) {
      const nextMs = refMs + i * STEP_MS;
      const d = evalDiff(nextMs);
      if (d >= 0) {
        loMs = prevMs;
        hiMs = nextMs;
        found = true;
        break;
      }
      prevMs = nextMs;
    }
    if (!found) {
      loMs = refMs;
      hiMs = refMs + MAX_STEPS * STEP_MS;
    }
  }

  // Bisection for sub-millisecond precision
  for (let iter = 0; iter < 45; iter++) {
    const midMs = (loMs! + hiMs!) / 2;
    const midDiff = evalDiff(midMs);
    if (midDiff < 0) {
      loMs = midMs;
    } else {
      hiMs = midMs;
    }
  }

  return new Date(Math.round((loMs! + hiMs!) / 2));
}
