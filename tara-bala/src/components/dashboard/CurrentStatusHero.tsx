import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import {
  LanguageCode,
  NakshatraInfo,
  NakshatraState,
  TaraCategoryInfo,
} from '../../types/astrology';
import { AYANAMSA_LABELS, formatDegreesDms } from '../../utils/astrologyCalculations';
import { getAuspiciousnessVisual } from '../../utils/auspiciousnessStyles';
import {
  formatDateLong,
  formatDurationRemaining,
  formatNumber,
  formatTime,
} from '../../utils/dateTime';

interface CurrentStatusHeroProps {
  now: Date;
  state: NakshatraState;
  currentTara: TaraCategoryInfo;
  nextTara: TaraCategoryInfo;
  birthNakshatra: NakshatraInfo;
  birthLocation: string;
  timeZone: string;
  ayanamsa: keyof typeof AYANAMSA_LABELS;
  lang: LanguageCode;
  onRefresh: () => void;
}

export const CurrentStatusHero: React.FC<CurrentStatusHeroProps> = ({
  now,
  state,
  currentTara,
  nextTara,
  birthNakshatra,
  birthLocation,
  timeZone,
  ayanamsa,
  lang,
  onRefresh,
}) => {
  const visual = getAuspiciousnessVisual(currentTara.auspiciousness);
  const { currentNakshatra, nextNakshatra, startTime, endTime, position, lastUpdated, isStale, error } =
    state;

  const progressPct = Math.min(100, Math.max(0, Math.round(position.progressPercent)));

  return (
    <section
      aria-label={lang === 'bn' ? 'বর্তমান তারা বল ও চন্দ্র নক্ষত্র অবস্থা' : 'Current Tara Bala and Moon Nakshatra Status'}
      className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8"
    >
      {/* Outdated / Ephemeris Error Warning if applicable */}
      {(isStale || error) && (
        <div
          role="alert"
          className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-700" />
            <div>
              <p className="font-semibold">
                {lang === 'bn'
                  ? 'সর্বশেষ জ্যোতির্বৈজ্ঞানিক তথ্য পুরোনো হতে পারে'
                  : 'Astronomical calculation may be outdated'}
              </p>
              <p className="text-xs text-amber-800 mt-0.5">
                {lang === 'bn' ? 'সর্বশেষ হালনাগাদ:' : 'Last updated:'}{' '}
                <span className="tabular-nums">{formatTime(lastUpdated, timeZone, lang, true)}</span>
                {error ? ` · ${error}` : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            className="self-start sm:self-auto px-3 py-1.5 text-xs font-semibold rounded-md bg-amber-900 text-white hover:bg-amber-800 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'bn' ? 'পুনরায় গণনা করুন' : 'Recalculate'}
          </button>
        </div>
      )}

      {/* Quiet inline metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 pb-5 border-b border-stone-200">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-slate-700">{formatDateLong(now, timeZone, lang)}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-slate-700">
            {formatTime(now, timeZone, lang, true)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{birthLocation}</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>
            {lang === 'bn' ? 'জন্ম নক্ষত্র:' : 'Birth Nakshatra:'}{' '}
            <strong className="font-semibold text-slate-800">
              {lang === 'bn' ? birthNakshatra.nameBn : birthNakshatra.nameEn}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>{lang === 'bn' ? AYANAMSA_LABELS[ayanamsa].bn : AYANAMSA_LABELS[ayanamsa].en}</span>
        </div>
      </div>

      {/* Dominant Focal Answer: Current Tara & Auspiciousness */}
      <div className="pt-6 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-medium text-slate-500">
            {lang === 'bn' ? 'বর্তমান তারা বল' : 'Current Tara Bala'}
          </p>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              {lang === 'bn' ? currentTara.nameBn : currentTara.nameEn}
            </h1>
            <span
              className={`inline-flex items-center gap-2 text-base sm:text-lg font-semibold ${visual.textColor}`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${visual.dotColor}`} aria-hidden="true" />
              {lang === 'bn'
                ? currentTara.auspiciousnessLabelBn
                : currentTara.auspiciousnessLabelEn}
            </span>
          </div>
          <p className="text-base text-slate-600 leading-relaxed">
            {lang === 'bn' ? currentTara.shortDescBn : currentTara.shortDescEn}
          </p>
        </div>

        {/* Moon Nakshatra Traversal Progress */}
        <div className="w-full lg:w-72 shrink-0 bg-stone-50 border border-stone-200 rounded-lg p-4">
          <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
            <span>
              {lang === 'bn' ? 'নক্ষত্র অগ্রগতি' : 'Nakshatra Progress'}
            </span>
            <span className="font-mono tabular-nums font-medium text-slate-900">
              {formatNumber(progressPct, lang)}%
            </span>
          </div>
          <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${visual.barColor}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 font-mono tabular-nums">
            <span>{formatTime(startTime, timeZone, lang)}</span>
            <span>{formatTime(endTime, timeZone, lang)}</span>
          </div>
        </div>
      </div>

      {/* 4-Column Key Astronomical Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-6 border-t border-stone-200">
        <div>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'বর্তমান চন্দ্র নক্ষত্র' : 'Current Moon Nakshatra'}
          </p>
          <p className="text-lg font-semibold text-slate-900 mt-1">
            {lang === 'bn' ? currentNakshatra.nameBn : currentNakshatra.nameEn}
            <span className="text-sm font-normal text-slate-500 ml-1.5">
              · {lang === 'bn' ? `পাদ ${formatNumber(position.pada, lang)}` : `Pada ${position.pada}`}
            </span>
          </p>
          <p className="text-xs font-mono tabular-nums text-slate-500 mt-1">
            {formatDegreesDms(position.siderealLongitude)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'নক্ষত্র পরিবর্তনের সময়' : 'Transition Time'}
          </p>
          <p className="text-lg font-semibold text-slate-900 mt-1 font-mono tabular-nums">
            {formatTime(endTime, timeZone, lang)}
          </p>
          <p className="text-xs text-slate-500 mt-1 tabular-nums">
            {formatDurationRemaining(endTime, now, lang)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            {lang === 'bn' ? 'পরবর্তী নক্ষত্র' : 'Next Nakshatra'}
          </p>
          <p className="text-lg font-semibold text-slate-900 mt-1">
            {lang === 'bn' ? nextNakshatra.nameBn : nextNakshatra.nameEn}
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {lang === 'bn' ? nextTara.nameBn : nextTara.nameEn} ·{' '}
            {lang === 'bn' ? nextTara.auspiciousnessLabelBn : nextTara.auspiciousnessLabelEn}
          </p>
        </div>

        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500">
              {lang === 'bn' ? 'সর্বশেষ গণনা' : 'Last Calculation'}
            </p>
            <p className="text-lg font-semibold text-slate-900 mt-1 font-mono tabular-nums">
              {formatTime(lastUpdated, timeZone, lang, true)}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {lang === 'bn' ? 'স্বয়ংক্রিয় ইফেমেরিস' : 'Live ephemeris'}
            </p>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            aria-label={lang === 'bn' ? 'তথ্য হালনাগাদ করুন' : 'Refresh calculation'}
            className="p-2 rounded-lg border border-stone-200 text-slate-600 hover:text-slate-900 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
