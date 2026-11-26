import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getMultiDayForecast } from '../../services/nakshatraService';
import { AyanamsaType, LanguageCode } from '../../types/astrology';
import { getAuspiciousnessVisual } from '../../utils/auspiciousnessStyles';
import { formatDateStrLong, formatTime, getLocalDateString } from '../../utils/dateTime';

interface ForecastListProps {
  daysCount: 7 | 30;
  timeZone: string;
  ayanamsa: AyanamsaType;
  birthNakshatraIndex: number;
  lang: LanguageCode;
}

export const ForecastList: React.FC<ForecastListProps> = ({
  daysCount,
  timeZone,
  ayanamsa,
  birthNakshatraIndex,
  lang,
}) => {
  const startDateStr = getLocalDateString(new Date(), timeZone);

  const items = useMemo(
    () =>
      getMultiDayForecast(
        startDateStr,
        daysCount,
        timeZone,
        ayanamsa,
        birthNakshatraIndex
      ),
    [startDateStr, daysCount, timeZone, ayanamsa, birthNakshatraIndex]
  );

  return (
    <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-stone-200">
        <h2 className="text-lg font-semibold text-slate-900">
          {lang === 'bn'
            ? daysCount === 7
              ? 'আগামী ৭ দিনের তারা বল পূর্বাভাস'
              : 'আগামী ৩০ দিনের তারা বল পূর্বাভাস'
            : daysCount === 7
            ? 'Next 7 Days Forecast'
            : 'Next 30 Days Forecast'}
        </h2>
        <p className="text-sm text-slate-500 mt-0.5">
          {lang === 'bn'
            ? 'যেকোনো তারিখে ক্লিক করে সেই দিনের পূর্ণাঙ্গ নক্ষত্র ও ব্যবসায়িক প্রতিবেদন দেখুন।'
            : 'Click any date to inspect its full Nakshatra transition schedule and business guide.'}
        </p>
      </div>

      <div className="divide-y divide-stone-100">
        {items.map((item) => {
          const visual = getAuspiciousnessVisual(item.primaryTara.auspiciousness);
          const transitionSegs = item.segments;
          return (
            <Link
              key={item.dateStr}
              to={`/day/${item.dateStr}`}
              className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50/80 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-sm font-semibold text-slate-900">
                    {formatDateStrLong(item.dateStr, timeZone, lang)}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-sm text-slate-700">
                    {lang === 'bn' ? item.primaryNakshatra.nameBn : item.primaryNakshatra.nameEn}
                  </span>
                  {transitionSegs.length > 1 && (
                    <span className="text-xs text-slate-500 font-mono tabular-nums">
                      ({lang === 'bn' ? 'পরিবর্তন:' : 'changes'}{' '}
                      {formatTime(transitionSegs[0].endTime, timeZone, lang)})
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  {lang === 'bn' ? item.shortRecommendationBn : item.shortRecommendationEn}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                <div className="text-left sm:text-right">
                  <p className="text-sm font-semibold text-slate-900">
                    {lang === 'bn' ? item.primaryTara.nameBn : item.primaryTara.nameEn}
                  </p>
                  <p className={`inline-flex items-center gap-1.5 text-xs font-semibold ${visual.textColor}`}>
                    <span className={`w-2 h-2 rounded-full ${visual.dotColor}`} aria-hidden="true" />
                    {lang === 'bn'
                      ? item.primaryTara.auspiciousnessLabelBn
                      : item.primaryTara.auspiciousnessLabelEn}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
