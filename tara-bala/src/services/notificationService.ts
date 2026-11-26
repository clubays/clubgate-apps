import { LanguageCode, NakshatraInfo, TaraCategoryInfo } from '../types/astrology';
import { formatTime } from '../utils/dateTime';

export interface InAppNotification {
  id: string;
  title: string;
  body: string;
  timestamp: Date;
}

export function canUseBrowserNotifications(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (!canUseBrowserNotifications()) return 'unsupported';
  return window.Notification.permission;
}

export async function requestNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!canUseBrowserNotifications()) return 'unsupported';
  try {
    return await window.Notification.requestPermission();
  } catch {
    return 'denied';
  }
}

export function sendBrowserNotification(title: string, body: string): boolean {
  if (!canUseBrowserNotifications()) return false;
  if (window.Notification.permission !== 'granted') return false;
  try {
    new window.Notification(title, { body });
    return true;
  } catch {
    return false;
  }
}

export function buildTransitionNotification(
  nakshatra: NakshatraInfo,
  tara: TaraCategoryInfo,
  endTime: Date,
  timeZone: string,
  lang: LanguageCode
): { title: string; body: string } {
  const endStr = formatTime(endTime, timeZone, lang);
  if (lang === 'bn') {
    return {
      title: `নতুন নক্ষত্র শুরু: ${nakshatra.nameBn} (${tara.nameBn})`,
      body: `তারা বল: ${tara.auspiciousnessLabelBn} · চলবে ${endStr} পর্যন্ত।`,
    };
  }
  return {
    title: `New Nakshatra: ${nakshatra.nameEn} (${tara.nameEn})`,
    body: `Tara Bala: ${tara.auspiciousnessLabelEn} · Active until ${endStr}.`,
  };
}

export function buildUpcomingTransitionNotification(
  nextNakshatra: NakshatraInfo,
  nextTara: TaraCategoryInfo,
  transitionTime: Date,
  timeZone: string,
  lang: LanguageCode
): { title: string; body: string } {
  const timeStr = formatTime(transitionTime, timeZone, lang);
  if (lang === 'bn') {
    return {
      title: `আসন্ন নক্ষত্র পরিবর্তন (${timeStr})`,
      body: `শীঘ্রই ${nextNakshatra.nameBn} নক্ষত্র শুরু হবে — ${nextTara.nameBn} (${nextTara.auspiciousnessLabelBn})।`,
    };
  }
  return {
    title: `Upcoming Nakshatra Transition (${timeStr})`,
    body: `${nextNakshatra.nameEn} begins soon — ${nextTara.nameEn} (${nextTara.auspiciousnessLabelEn}).`,
  };
}

export function buildMorningSummaryNotification(
  nakshatra: NakshatraInfo,
  tara: TaraCategoryInfo,
  lang: LanguageCode
): { title: string; body: string } {
  if (lang === 'bn') {
    return {
      title: `আজকের তারা বল: ${tara.nameBn} (${tara.auspiciousnessLabelBn})`,
      body: `চন্দ্র নক্ষত্র: ${nakshatra.nameBn}। ${tara.shortDescBn}`,
    };
  }
  return {
    title: `Daily Tara Bala: ${tara.nameEn} (${tara.auspiciousnessLabelEn})`,
    body: `Moon in ${nakshatra.nameEn}. ${tara.shortDescEn}`,
  };
}
