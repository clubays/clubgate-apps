import React, { useState } from 'react';
import { ForecastList } from '../components/calendar/ForecastList';
import { MonthlyCalendar } from '../components/calendar/MonthlyCalendar';
import { useUserProfile } from '../hooks/useUserProfile';
import { getLocalDateParts } from '../utils/dateTime';

type CalendarTab = 'monthly' | '7day' | '30day';

export const CalendarPage: React.FC = () => {
  const { profile } = useUserProfile();
  const lang = profile.language;
  const todayParts = getLocalDateParts(new Date(), profile.timezone);

  const [tab, setTab] = useState<CalendarTab>('monthly');
  const [year, setYear] = useState(todayParts.year);
  const [month, setMonth] = useState(todayParts.month);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950">
            {lang === 'bn' ? 'দৈনিক পঞ্জিকা ও তারা বল পূর্বাভাস' : 'Daily Calendar & Forecasts'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {lang === 'bn'
              ? 'প্রতিদিনের চন্দ্র নক্ষত্র, তারা বল ও শুভাশুভ সূচক দেখুন এবং যেকোনো দিনে ক্লিক করে বিস্তারিত জানুন।'
              : 'Explore monthly Moon Nakshatra alignments, 7-day, and 30-day forecasts.'}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg self-start sm:self-auto shrink-0">
          {(
            [
              { key: 'monthly', bn: 'মাসিক পঞ্জিকা', en: 'Monthly' },
              { key: '7day', bn: '৭ দিন', en: '7 Days' },
              { key: '30day', bn: '৩০ দিন', en: '30 Days' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === item.key
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'bn' ? item.bn : item.en}
            </button>
          ))}
        </div>
      </div>

      {tab === 'monthly' && (
        <MonthlyCalendar
          year={year}
          month={month}
          timeZone={profile.timezone}
          ayanamsa={profile.ayanamsa}
          birthNakshatraIndex={profile.birthNakshatraIndex}
          lang={lang}
          onChangeMonth={(nextY, nextM) => {
            setYear(nextY);
            setMonth(nextM);
          }}
        />
      )}

      {tab === '7day' && (
        <ForecastList
          daysCount={7}
          timeZone={profile.timezone}
          ayanamsa={profile.ayanamsa}
          birthNakshatraIndex={profile.birthNakshatraIndex}
          lang={lang}
        />
      )}

      {tab === '30day' && (
        <ForecastList
          daysCount={30}
          timeZone={profile.timezone}
          ayanamsa={profile.ayanamsa}
          birthNakshatraIndex={profile.birthNakshatraIndex}
          lang={lang}
        />
      )}
    </div>
  );
};
