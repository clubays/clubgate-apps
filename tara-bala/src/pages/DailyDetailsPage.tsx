import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { BusinessGuidanceSection } from '../components/business/BusinessGuidanceSection';
import { CategoryCardsGrid } from '../components/dashboard/CategoryCardsGrid';
import { DailyRecommendationsGrid } from '../components/dashboard/DailyRecommendationsGrid';
import { NakshatraTimelineTable } from '../components/dashboard/NakshatraTimelineTable';
import { useUserProfile } from '../hooks/useUserProfile';
import { getDailyForecast } from '../services/nakshatraService';
import { getTaraRecommendations } from '../services/recommendationService';
import { getBirthNakshatraInfo } from '../services/taraBalaService';
import { getAuspiciousnessVisual } from '../utils/auspiciousnessStyles';
import { addDaysToDateStr, formatDateStrLong, getLocalDateString } from '../utils/dateTime';

export const DailyDetailsPage: React.FC = () => {
  const { dateStr: rawDate } = useParams<{ dateStr: string }>();
  const navigate = useNavigate();
  const { profile } = useUserProfile();
  const lang = profile.language;

  const isValidDate = rawDate && /^\d{4}-\d{2}-\d{2}$/.test(rawDate);
  const dateStr = isValidDate ? rawDate : getLocalDateString(new Date(), profile.timezone);

  const forecast = useMemo(
    () =>
      getDailyForecast(
        dateStr,
        profile.timezone,
        profile.ayanamsa,
        profile.birthNakshatraIndex
      ),
    [dateStr, profile.timezone, profile.ayanamsa, profile.birthNakshatraIndex]
  );

  const recommendations = useMemo(
    () => getTaraRecommendations(forecast.primaryTara.number),
    [forecast.primaryTara.number]
  );

  const birthNakshatra = getBirthNakshatraInfo(profile.birthNakshatraIndex);
  const visual = getAuspiciousnessVisual(forecast.primaryTara.auspiciousness);

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Day Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          to="/calendar"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'পঞ্জিকায় ফিরে যান' : 'Back to Calendar'}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(`/day/${addDaysToDateStr(dateStr, -1)}`)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-stone-50 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'আগের দিন' : 'Previous Day'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate(`/day/${addDaysToDateStr(dateStr, 1)}`)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-stone-50 cursor-pointer"
          >
            <span>{lang === 'bn' ? 'পরের দিন' : 'Next Day'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Day Summary Header */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
        <div className="text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{formatDateStrLong(dateStr, profile.timezone, lang)}</span>
          <span aria-hidden="true">·</span>
          <span>
            {lang === 'bn' ? 'জন্ম নক্ষত্র:' : 'Birth Nakshatra:'}{' '}
            {lang === 'bn' ? birthNakshatra.nameBn : birthNakshatra.nameEn}
          </span>
          <span aria-hidden="true">·</span>
          <span>{profile.timezone}</span>
        </div>

        <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950">
            {lang === 'bn' ? forecast.primaryTara.nameBn : forecast.primaryTara.nameEn}
          </h1>
          <span className={`inline-flex items-center gap-2 text-base font-semibold ${visual.textColor}`}>
            <span className={`w-2.5 h-2.5 rounded-full ${visual.dotColor}`} aria-hidden="true" />
            {lang === 'bn'
              ? forecast.primaryTara.auspiciousnessLabelBn
              : forecast.primaryTara.auspiciousnessLabelEn}
          </span>
        </div>

        <p className="text-sm sm:text-base text-slate-600 mt-2">
          {lang === 'bn'
            ? `প্রধান চন্দ্র নক্ষত্র: ${forecast.primaryNakshatra.nameBn} · ${forecast.primaryTara.shortDescBn}`
            : `Primary Moon Nakshatra: ${forecast.primaryNakshatra.nameEn} · ${forecast.primaryTara.shortDescEn}`}
        </p>
      </section>

      <NakshatraTimelineTable
        segments={forecast.segments}
        timeZone={profile.timezone}
        lang={lang}
        showCalendarLink={false}
      />

      <DailyRecommendationsGrid recommendations={recommendations} lang={lang} />

      <CategoryCardsGrid categories={recommendations.categories} lang={lang} />

      <BusinessGuidanceSection
        tara={forecast.primaryTara}
        activities={recommendations.businessActivities}
        lang={lang}
        compact={true}
      />
    </div>
  );
};
