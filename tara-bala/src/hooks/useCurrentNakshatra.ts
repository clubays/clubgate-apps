import { useCallback, useEffect, useRef, useState } from 'react';
import { getDayNakshatraTimeline, getNakshatraStateAt } from '../services/nakshatraService';
import { AyanamsaType, NakshatraState, TimelineSegment } from '../types/astrology';
import { getLocalDateString } from '../utils/dateTime';

export interface CurrentNakshatraResult {
  now: Date;
  state: NakshatraState | null;
  todayTimeline: TimelineSegment[];
  refresh: () => void;
  error: string | null;
}

export function useCurrentNakshatra(
  ayanamsa: AyanamsaType,
  timeZone: string,
  birthNakshatraIndex: number
): CurrentNakshatraResult {
  const [now, setNow] = useState<Date>(() => new Date());
  const [state, setState] = useState<NakshatraState | null>(null);
  const [todayTimeline, setTodayTimeline] = useState<TimelineSegment[]>([]);
  const [error, setError] = useState<string | null>(null);

  const lastCalculatedRef = useRef<NakshatraState | null>(null);

  const recalculate = useCallback(
    (targetDate: Date) => {
      try {
        const nextState = getNakshatraStateAt(targetDate, ayanamsa);
        const dateStr = getLocalDateString(targetDate, timeZone);
        const timeline = getDayNakshatraTimeline(
          dateStr,
          timeZone,
          ayanamsa,
          birthNakshatraIndex,
          targetDate
        );
        lastCalculatedRef.current = nextState;
        setState(nextState);
        setTodayTimeline(timeline);
        setError(nextState.error ?? null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Calculation failed';
        setError(message);
        if (lastCalculatedRef.current) {
          setState({
            ...lastCalculatedRef.current,
            isStale: true,
            error: message,
          });
        }
      }
    },
    [ayanamsa, timeZone, birthNakshatraIndex]
  );

  // Initial + dependency-driven recalculation
  useEffect(() => {
    const current = new Date();
    setNow(current);
    recalculate(current);
  }, [recalculate]);

  // Live 1-second local clock + automatic recalculation when Nakshatra ends or minute ticks
  useEffect(() => {
    const clockTimer = window.setInterval(() => {
      const current = new Date();
      setNow(current);

      const activeState = lastCalculatedRef.current;
      if (activeState && current.getTime() >= activeState.endTime.getTime()) {
        recalculate(current);
      }
    }, 1000);

    // Periodic 60-second ephemeris refresh
    const ephemerisTimer = window.setInterval(() => {
      recalculate(new Date());
    }, 60_000);

    return () => {
      window.clearInterval(clockTimer);
      window.clearInterval(ephemerisTimer);
    };
  }, [recalculate]);

  // Exact transition timeout trigger so dashboard flips the instant Moon enters next Nakshatra
  useEffect(() => {
    if (!state) return;
    const msUntilEnd = state.endTime.getTime() - Date.now();
    if (msUntilEnd <= 0 || msUntilEnd > 48 * 3600 * 1000) return;

    const transitionTimer = window.setTimeout(() => {
      const exactNow = new Date(Date.now() + 250);
      setNow(exactNow);
      recalculate(exactNow);
    }, msUntilEnd + 250);

    return () => window.clearTimeout(transitionTimer);
  }, [state?.endTime.getTime(), recalculate]);

  const refresh = useCallback(() => {
    const current = new Date();
    setNow(current);
    recalculate(current);
  }, [recalculate]);

  return { now, state, todayTimeline, refresh, error };
}
