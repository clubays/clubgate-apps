import { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildMorningSummaryNotification,
  buildTransitionNotification,
  buildUpcomingTransitionNotification,
  InAppNotification,
  sendBrowserNotification,
} from '../services/notificationService';
import { getTaraRecommendations } from '../services/recommendationService';
import { getBirthNakshatraInfo, getTaraCategory } from '../services/taraBalaService';
import { getLocalDateString } from '../utils/dateTime';
import { useCurrentNakshatra } from './useCurrentNakshatra';
import { useUserProfile } from './useUserProfile';

export function useTaraBala() {
  const { profile } = useUserProfile();
  const { now, state, todayTimeline, refresh, error } = useCurrentNakshatra(
    profile.ayanamsa,
    profile.timezone,
    profile.birthNakshatraIndex
  );

  const [inAppAlerts, setInAppAlerts] = useState<InAppNotification[]>([]);
  const prevNakshatraIdxRef = useRef<number | null>(null);
  const prevTaraNumRef = useRef<number | null>(null);
  const upcomingSentForEndRef = useRef<number | null>(null);
  const morningSentDateRef = useRef<string | null>(null);

  const birthNakshatra = useMemo(
    () => getBirthNakshatraInfo(profile.birthNakshatraIndex),
    [profile.birthNakshatraIndex]
  );

  const currentTara = useMemo(() => {
    if (!state) return null;
    return getTaraCategory(state.currentNakshatra.index, profile.birthNakshatraIndex);
  }, [state, profile.birthNakshatraIndex]);

  const nextTara = useMemo(() => {
    if (!state) return null;
    return getTaraCategory(state.nextNakshatra.index, profile.birthNakshatraIndex);
  }, [state, profile.birthNakshatraIndex]);

  const recommendations = useMemo(() => {
    if (!currentTara) return null;
    return getTaraRecommendations(currentTara.number);
  }, [currentTara]);

  // Notification dispatcher on real transitions & configured alerts
  useEffect(() => {
    if (!state || !currentTara || !nextTara) return;
    const notifPrefs = profile.notifications;
    if (!notifPrefs.enabled) {
      prevNakshatraIdxRef.current = state.currentNakshatra.index;
      prevTaraNumRef.current = currentTara.number;
      return;
    }

    const pushAlert = (title: string, body: string) => {
      sendBrowserNotification(title, body);
      setInAppAlerts((prev) => [
        { id: `${Date.now()}-${Math.random()}`, title, body, timestamp: new Date() },
        ...prev.slice(0, 4),
      ]);
    };

    // Detect Nakshatra or Tara transition after initial mount
    if (prevNakshatraIdxRef.current !== null) {
      const nakshatraChanged = prevNakshatraIdxRef.current !== state.currentNakshatra.index;
      const taraChanged = prevTaraNumRef.current !== currentTara.number;

      if ((nakshatraChanged && notifPrefs.onNakshatraChange) || (taraChanged && notifPrefs.onTaraChange)) {
        const msg = buildTransitionNotification(
          state.currentNakshatra,
          currentTara,
          state.endTime,
          profile.timezone,
          profile.language
        );
        pushAlert(msg.title, msg.body);
      }
    }

    prevNakshatraIdxRef.current = state.currentNakshatra.index;
    prevTaraNumRef.current = currentTara.number;

    // Upcoming transition check
    if (notifPrefs.upcomingTransitionAlert) {
      const minsLeft = (state.endTime.getTime() - now.getTime()) / 60000;
      const endKey = state.endTime.getTime();
      if (
        minsLeft > 0 &&
        minsLeft <= notifPrefs.leadMinutesBeforeTransition &&
        upcomingSentForEndRef.current !== endKey
      ) {
        upcomingSentForEndRef.current = endKey;
        const msg = buildUpcomingTransitionNotification(
          state.nextNakshatra,
          nextTara,
          state.endTime,
          profile.timezone,
          profile.language
        );
        pushAlert(msg.title, msg.body);
      }
    }

    // Daily morning summary check (after 06:00 AM local time once per day)
    if (notifPrefs.dailyMorningSummary) {
      const dateStr = getLocalDateString(now, profile.timezone);
      if (morningSentDateRef.current !== dateStr) {
        morningSentDateRef.current = dateStr;
        const msg = buildMorningSummaryNotification(
          state.currentNakshatra,
          currentTara,
          profile.language
        );
        pushAlert(msg.title, msg.body);
      }
    }
  }, [state, currentTara, nextTara, now, profile]);

  const dismissAlert = (id: string) => {
    setInAppAlerts((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    now,
    profile,
    birthNakshatra,
    state,
    currentTara,
    nextTara,
    recommendations,
    todayTimeline,
    refresh,
    error,
    inAppAlerts,
    dismissAlert,
  };
}
