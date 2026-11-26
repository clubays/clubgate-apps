import React, { useState } from 'react';
import { Bell, Check, RotateCcw } from 'lucide-react';
import { TaraClassificationTable } from '../components/settings/TaraClassificationTable';
import { COMMON_TIMEZONES, LOCATION_PRESETS } from '../data/locations';
import { NAKSHATRAS } from '../data/nakshatras';
import { useTaraBala } from '../hooks/useTaraBala';
import { useUserProfile } from '../hooks/useUserProfile';
import {
  buildMorningSummaryNotification,
  getNotificationPermission,
  requestNotificationPermission,
  sendBrowserNotification,
} from '../services/notificationService';
import { AyanamsaType } from '../types/astrology';
import { AYANAMSA_LABELS } from '../utils/astrologyCalculations';
import { formatNumber } from '../utils/dateTime';

export const SettingsPage: React.FC = () => {
  const { profile, updateProfile, resetProfile } = useUserProfile();
  const { state, currentTara } = useTaraBala();
  const lang = profile.language;

  const [permission, setPermission] = useState(getNotificationPermission);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const flashSaved = (msgBn: string, msgEn: string) => {
    setSavedMessage(lang === 'bn' ? msgBn : msgEn);
    window.setTimeout(() => setSavedMessage(null), 2500);
  };

  const handleEnableNotifications = async () => {
    const nextEnabled = !profile.notifications.enabled;
    if (nextEnabled) {
      const perm = await requestNotificationPermission();
      setPermission(perm);
    }
    updateProfile({
      notifications: {
        ...profile.notifications,
        enabled: nextEnabled,
      },
    });
    flashSaved('বিজ্ঞপ্তি সেটিংস সংরক্ষিত হয়েছে', 'Notification settings saved');
  };

  const handleTestNotification = async () => {
    if (!state || !currentTara) return;
    let perm = getNotificationPermission();
    if (perm === 'default') {
      perm = await requestNotificationPermission();
      setPermission(perm);
    }
    const msg = buildMorningSummaryNotification(state.currentNakshatra, currentTara, lang);
    const sent = sendBrowserNotification(msg.title, msg.body);
    flashSaved(
      sent ? 'পরীক্ষামূলক বিজ্ঞপ্তি পাঠানো হয়েছে' : `${msg.title} — ${msg.body}`,
      sent ? 'Test notification dispatched' : `${msg.title} — ${msg.body}`
    );
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950">
            {lang === 'bn' ? 'প্রোফাইল ও গণনা সেটিংস' : 'Profile & Calculation Settings'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'bn'
              ? 'আপনার জন্ম নক্ষত্র জানা থাকলে জন্ম সময় ছাড়াই সকল হিসাব স্বয়ংক্রিয়ভাবে হালনাগাদ হবে।'
              : 'Birth time is not required when you already know your Birth Nakshatra. All preferences save locally.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetProfile();
            flashSaved('বিশাখা ও কলকাতা ডিফল্টে রিসেট করা হয়েছে', 'Reset to Vishakha & Kolkata defaults');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-stone-200 bg-white text-slate-700 hover:bg-stone-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{lang === 'bn' ? 'ডিফল্ট রিসেট' : 'Reset Defaults'}</span>
        </button>
      </div>

      {savedMessage && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"
        >
          <Check className="w-4 h-4 shrink-0" />
          <span>{savedMessage}</span>
        </div>
      )}

      {/* Core Profile Configuration */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 space-y-6">
        <h2 className="text-lg font-semibold text-slate-900">
          {lang === 'bn' ? 'ব্যক্তিগত জন্ম ও পঞ্জিকা তথ্য' : 'Personal & Astronomical Preferences'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Birth Nakshatra */}
          <div>
            <label htmlFor="birth-nakshatra" className="block text-sm font-medium text-slate-700 mb-1.5">
              {lang === 'bn' ? 'জন্ম নক্ষত্র (জন্ম সময় আবশ্যক নয়)' : 'Birth Nakshatra (birth time optional)'}
            </label>
            <select
              id="birth-nakshatra"
              value={profile.birthNakshatraIndex}
              onChange={(e) => {
                updateProfile({ birthNakshatraIndex: Number(e.target.value) });
                flashSaved('জন্ম নক্ষত্র হালনাগাদ হয়েছে', 'Birth Nakshatra updated');
              }}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              {NAKSHATRAS.map((n) => (
                <option key={n.id} value={n.index}>
                  {formatNumber(n.index + 1, lang)}. {n.nameBn} ({n.nameEn}) — {lang === 'bn' ? n.lordBn : n.lordEn}
                </option>
              ))}
            </select>
          </div>

          {/* Ayanamsa */}
          <div>
            <label htmlFor="ayanamsa-select" className="block text-sm font-medium text-slate-700 mb-1.5">
              {lang === 'bn' ? 'অয়নাংশ পদ্ধতি (Ayanamsa)' : 'Ayanamsa System'}
            </label>
            <select
              id="ayanamsa-select"
              value={profile.ayanamsa}
              onChange={(e) => {
                updateProfile({ ayanamsa: e.target.value as AyanamsaType });
                flashSaved('অয়নাংশ পরিবর্তিত হয়েছে', 'Ayanamsa updated');
              }}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              {(Object.keys(AYANAMSA_LABELS) as AyanamsaType[]).map((key) => (
                <option key={key} value={key}>
                  {lang === 'bn' ? AYANAMSA_LABELS[key].bn : AYANAMSA_LABELS[key].en}
                </option>
              ))}
            </select>
          </div>

          {/* Location Preset + Custom Input */}
          <div>
            <label htmlFor="location-input" className="block text-sm font-medium text-slate-700 mb-1.5">
              {lang === 'bn' ? 'জন্মস্থান / বর্তমান অবস্থান' : 'Birth / Reference Location'}
            </label>
            <input
              id="location-input"
              type="text"
              value={profile.birthLocation}
              onChange={(e) => updateProfile({ birthLocation: e.target.value })}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {LOCATION_PRESETS.slice(0, 5).map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    updateProfile({
                      birthLocation: lang === 'bn' ? loc.labelBn : loc.labelEn,
                      timezone: loc.timezone,
                    });
                    flashSaved('অবস্থান ও সময় অঞ্চল সংরক্ষিত', 'Location and timezone saved');
                  }}
                  className="text-xs text-slate-600 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
                >
                  {lang === 'bn' ? loc.labelBn.split(',')[0] : loc.labelEn.split(',')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Timezone */}
          <div>
            <label htmlFor="timezone-select" className="block text-sm font-medium text-slate-700 mb-1.5">
              {lang === 'bn' ? 'সময় অঞ্চল (Timezone)' : 'Timezone'}
            </label>
            <select
              id="timezone-select"
              value={profile.timezone}
              onChange={(e) => {
                updateProfile({ timezone: e.target.value });
                flashSaved('সময় অঞ্চল হালনাগাদ হয়েছে', 'Timezone updated');
              }}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
            >
              {COMMON_TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>

          {/* Language */}
          <div>
            <span className="block text-sm font-medium text-slate-700 mb-1.5">
              {lang === 'bn' ? 'অ্যাপ্লিকেশনের ভাষা' : 'Application Language'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateProfile({ language: 'bn' })}
                className={`px-4 py-2 text-sm font-medium rounded-lg border cursor-pointer ${
                  profile.language === 'bn'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                বাংলা (প্রাথমিক)
              </button>
              <button
                type="button"
                onClick={() => updateProfile({ language: 'en' })}
                className={`px-4 py-2 text-sm font-medium rounded-lg border cursor-pointer ${
                  profile.language === 'en'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Notification Preferences */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-slate-700 mt-0.5 shrink-0" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {lang === 'bn' ? 'ঐচ্ছিক বিজ্ঞপ্তি (Notifications)' : 'Optional Notifications'}
              </h2>
              <p className="text-sm text-slate-500">
                {lang === 'bn'
                  ? `ব্রাউজার অনুমতি অবস্থা: ${permission}`
                  : `Browser notification permission: ${permission}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleTestNotification}
              className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-stone-200 hover:bg-stone-50 text-slate-800 cursor-pointer"
            >
              {lang === 'bn' ? 'বিজ্ঞপ্তি পরীক্ষা করুন' : 'Send Test Alert'}
            </button>
            <button
              type="button"
              onClick={handleEnableNotifications}
              className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                profile.notifications.enabled
                  ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {profile.notifications.enabled
                ? lang === 'bn'
                  ? 'সক্রিয় আছে'
                  : 'Enabled'
                : lang === 'bn'
                ? 'সক্রিয় করুন'
                : 'Enable Alerts'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {(
            [
              {
                key: 'onNakshatraChange',
                bn: 'নতুন নক্ষত্র শুরু হলে বিজ্ঞপ্তি',
                en: 'When a new Nakshatra begins',
              },
              {
                key: 'onTaraChange',
                bn: 'তারা বল শ্রেণি পরিবর্তিত হলে বিজ্ঞপ্তি',
                en: 'When Tara category changes',
              },
              {
                key: 'dailyMorningSummary',
                bn: 'দৈনিক সকালের সংক্ষিপ্ত সারসংক্ষেপ',
                en: 'Daily morning summary',
              },
              {
                key: 'upcomingTransitionAlert',
                bn: 'আসন্ন নক্ষত্র পরিবর্তনের পূর্ব সতর্কতা',
                en: 'Upcoming Nakshatra transition alert',
              },
            ] as const
          ).map((opt) => (
            <label
              key={opt.key}
              className="flex items-center gap-3 p-3 rounded-lg border border-stone-200 hover:bg-stone-50/70 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={profile.notifications[opt.key]}
                onChange={(e) =>
                  updateProfile({
                    notifications: {
                      ...profile.notifications,
                      [opt.key]: e.target.checked,
                    },
                  })
                }
                className="w-4 h-4 rounded border-stone-300 text-slate-900 focus:ring-slate-900"
              />
              <span className="text-slate-800">{lang === 'bn' ? opt.bn : opt.en}</span>
            </label>
          ))}
        </div>

        <div className="flex items-center gap-3 text-sm pt-2">
          <label htmlFor="lead-minutes" className="text-slate-600">
            {lang === 'bn'
              ? 'পরিবর্তনের কত মিনিট আগে সতর্কতা:'
              : 'Lead time before transition (minutes):'}
          </label>
          <select
            id="lead-minutes"
            value={profile.notifications.leadMinutesBeforeTransition}
            onChange={(e) =>
              updateProfile({
                notifications: {
                  ...profile.notifications,
                  leadMinutesBeforeTransition: Number(e.target.value),
                },
              })
            }
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-mono"
          >
            {[15, 30, 60, 120].map((m) => (
              <option key={m} value={m}>
                {formatNumber(m, lang)} {lang === 'bn' ? 'মিনিট' : 'min'}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Complete 27-Nakshatra Classification Reference for User's Birth Nakshatra */}
      <TaraClassificationTable birthNakshatraIndex={profile.birthNakshatraIndex} lang={lang} />
    </div>
  );
};
