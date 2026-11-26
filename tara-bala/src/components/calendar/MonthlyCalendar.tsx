import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getDailyForecast } from '../../services/nakshatraService';
import { AyanamsaType, LanguageCode } from '../../types/astrology';
import { getAuspiciousnessVisual } from '../../utils/auspiciousnessStyles';
import {
  formatNumber,
  getDaysInMonth,
  getFirstWeekdayOfMonth,
  getLocalDateString,
  getMonthTitle,
  getWeekdayNamesShort,
} from '../../utils/dateTime';

interface MonthlyCalendarProps {
  year: number;
  month: number; // 1-12
  timeZone: string;
  ayanamsa: AyanamsaType;
  birthNakshatraIndex: number;
  lang: LanguageCode;
  onChangeMonth: (nextYear: number, nextMonth: number) => void;
}

export const MonthlyCalendar: React.FC<MonthlyCalendarProps> = ({
  year,
  month,
  timeZone,
  ayanamsa,
  birthNakshatraIndex,
  lang,
  onChangeMonth,
}) => {
  const todayStr = getLocalDateString(new Date(), timeZone);
  const daysInMonth = getDaysInMonth(year, month);
  const firstWeekday = getFirstWeekdayOfMonth(year, month);
  const weekdays = getWeekdayNamesShort(lang);

  const dayItems = useMemo(() => {
    const items = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      items.push({
        dayNumber: d,
        forecast: getDailyForecast(dateStr, timeZone, ayanamsa, birthNakshatraIndex),
      });
    }
    return items;
  }, [year, month, daysInMonth, timeZone, ayanamsa, birthNakshatraIndex]);

  const handlePrev = () => {
    if (month === 1) {
      onChangeMonth(year - 1, 12);
    } else {
      onChangeMonth(year, month - 1);
    }
  };

  const handleNext = () => {
    if (month === 12) {
      onChangeMonth(year + 1, 1);
    } else {
      onChangeMonth(year, month + 1);
    }
  };

  const legendItems: Array<{ labelBn: string; labelEn: string; dot: string }> = [
    { labelBn: 'অত্যন্ত শুভ', labelEn: 'Extremely Auspicious', dot: 'bg-emerald-600' },
    { labelBn: 'শুভ', labelEn: 'Auspicious', dot: 'bg-blue-600' },
    { labelBn: 'মিশ্র', labelEn: 'Mixed', dot: 'bg-amber-500' },
    { labelBn: 'অশুভ', labelEn: 'Inauspicious', dot: 'bg-orange-500' },
    { labelBn: 'অত্যন্ত অশুভ', labelEn: 'Highly Inauspicious', dot: 'bg-rose-600' },
  ];

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-4 sm:p-6">
      {/* Month Controls & Legend */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-stone-200">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={lang === 'bn' ? 'পূর্ববর্তী মাস' : 'Previous month'}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-50 text-slate-700 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 min-w-[160px] text-center">
            {getMonthTitle(year, month, lang)}
          </h2>
          <button
            type="button"
            onClick={handleNext}
            aria-label={lang === 'bn' ? 'পরবর্তী মাস' : 'Next month'}
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-stone-200 hover:bg-stone-50 text-slate-700 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Accessible Color + Text Legend */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
          {legendItems.map((item) => (
            <span key={item.labelEn} className="inline-flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${item.dot}`} aria-hidden="true" />
              <span>{lang === 'bn' ? item.labelBn : item.labelEn}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Desktop / Tablet Calendar Grid */}
      <div className="hidden md:grid grid-cols-7 gap-2 pt-4">
        {weekdays.map((wd) => (
          <div key={wd} className="text-xs font-semibold text-slate-500 px-2 py-1.5">
            {wd}
          </div>
        ))}

        {Array.from({ length: firstWeekday }).map((_, idx) => (
          <div key={`empty-${idx}`} className="min-h-[126px] rounded-lg bg-stone-50/40" />
        ))}

        {dayItems.map(({ dayNumber, forecast }) => {
          const visual = getAuspiciousnessVisual(forecast.primaryTara.auspiciousness);
          const isToday = forecast.dateStr === todayStr;

          return (
            <Link
              key={forecast.dateStr}
              to={`/day/${forecast.dateStr}`}
              className={`min-h-[126px] rounded-lg border p-2.5 flex flex-col justify-between transition-colors duration-150 ${
                visual.calendarBg
              } ${isToday ? 'ring-2 ring-slate-900 border-slate-900' : visual.calendarBorder}`}
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm font-bold text-slate-900 tabular-nums">
                    {formatNumber(dayNumber, lang)}
                  </span>
                  <span className={`w-2.5 h-2.5 rounded-full ${visual.dotColor}`} aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-slate-900 mt-1.5 truncate">
                  {lang === 'bn' ? forecast.primaryNakshatra.nameBn : forecast.primaryNakshatra.nameEn}
                </p>
                <p className={`text-[11px] font-semibold mt-0.5 ${visual.textColor}`}>
                  {lang === 'bn' ? forecast.primaryTara.nameBn : forecast.primaryTara.nameEn} ·{' '}
                  {lang === 'bn'
                    ? forecast.primaryTara.auspiciousnessLabelBn
                    : forecast.primaryTara.auspiciousnessLabelEn}
                </p>
              </div>
              <p className="text-[11px] text-slate-600 line-clamp-2 mt-2 leading-snug">
                {lang === 'bn' ? forecast.shortRecommendationBn : forecast.shortRecommendationEn}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Mobile Clean List View for Month */}
      <div className="md:hidden divide-y divide-stone-100 pt-2">
        {dayItems.map(({ dayNumber, forecast }) => {
          const visual = getAuspiciousnessVisual(forecast.primaryTara.auspiciousness);
          const isToday = forecast.dateStr === todayStr;
          return (
            <Link
              key={forecast.dateStr}
              to={`/day/${forecast.dateStr}`}
              className={`py-3 px-2 flex items-start justify-between gap-3 rounded-lg ${
                isToday ? 'bg-stone-100' : 'hover:bg-stone-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 text-center shrink-0">
                  <span className="text-base font-bold text-slate-900 tabular-nums">
                    {formatNumber(dayNumber, lang)}
                  </span>
                  {isToday && (
                    <span className="block text-[10px] font-semibold text-slate-700">
                      {lang === 'bn' ? 'আজ' : 'Today'}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {lang === 'bn'
                      ? forecast.primaryNakshatra.nameBn
                      : forecast.primaryNakshatra.nameEn}{' '}
                    ·{' '}
                    <span className={visual.textColor}>
                      {lang === 'bn' ? forecast.primaryTara.nameBn : forecast.primaryTara.nameEn}
                    </span>
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                    {lang === 'bn' ? forecast.shortRecommendationBn : forecast.shortRecommendationEn}
                  </p>
                </div>
              </div>
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${visual.textColor}`}>
                <span className={`w-2 h-2 rounded-full ${visual.dotColor}`} aria-hidden="true" />
                {lang === 'bn'
                  ? forecast.primaryTara.auspiciousnessLabelBn
                  : forecast.primaryTara.auspiciousnessLabelEn}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
