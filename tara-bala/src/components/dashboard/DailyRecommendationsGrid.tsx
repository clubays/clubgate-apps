import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, ShieldAlert, TrendingUp } from 'lucide-react';
import { LanguageCode, TaraRecommendations } from '../../types/astrology';

interface DailyRecommendationsGridProps {
  recommendations: TaraRecommendations;
  lang: LanguageCode;
}

export const DailyRecommendationsGrid: React.FC<DailyRecommendationsGridProps> = ({
  recommendations,
  lang,
}) => {
  const recommendedList = lang === 'bn' ? recommendations.recommendedBn : recommendations.recommendedEn;
  const avoidList = lang === 'bn' ? recommendations.avoidBn : recommendations.avoidEn;
  const specialAdvice = lang === 'bn' ? recommendations.specialAdviceBn : recommendations.specialAdviceEn;
  const businessSummary =
    lang === 'bn'
      ? recommendations.businessFinanceSummaryBn
      : recommendations.businessFinanceSummaryEn;

  return (
    <section
      aria-label={lang === 'bn' ? 'আজকের করণীয় ও বর্জনীয় নির্দেশিকা' : 'Daily Recommendations'}
      className="grid grid-cols-1 md:grid-cols-2 gap-5"
    >
      {/* 1. Recommended Activities */}
      <article className="bg-white border border-stone-200 rounded-xl p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          <h2 className="text-lg font-semibold text-slate-900">
            {lang === 'bn' ? 'আজকের শুভ কাজ' : 'Recommended Activities'}
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          {recommendedList.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="text-emerald-700 font-semibold mt-0.5" aria-hidden="true">
                +
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>

      {/* 2. Activities to Avoid */}
      <article className="bg-white border border-stone-200 rounded-xl p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <ShieldAlert className="w-5 h-5 text-orange-700 shrink-0" />
          <h2 className="text-lg font-semibold text-slate-900">
            {lang === 'bn' ? 'আজকের অশুভ বা এড়িয়ে চলার কাজ' : 'Activities to Avoid'}
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
          {avoidList.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="text-orange-700 font-semibold mt-0.5" aria-hidden="true">
                −
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>

      {/* 3. Special Advice */}
      <article className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <Compass className="w-5 h-5 text-slate-700 shrink-0" />
            <h2 className="text-lg font-semibold text-slate-900">
              {lang === 'bn' ? 'বিশেষ পরামর্শ' : 'Special Advice'}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">{specialAdvice}</p>
        </div>
        <p className="text-xs text-slate-500 mt-4 pt-3 border-t border-stone-100">
          {lang === 'bn'
            ? 'বিঃদ্রঃ জরুরি চিকিৎসা, আইনি বা নিরাপত্তাজনিত দায়িত্ব কখনোই স্থগিত রাখবেন না।'
            : 'Note: Never delay urgent medical, legal, financial, or safety responsibilities.'}
        </p>
      </article>

      {/* 4. Business & Finance Advice */}
      <article className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <TrendingUp className="w-5 h-5 text-slate-700 shrink-0" />
            <h2 className="text-lg font-semibold text-slate-900">
              {lang === 'bn' ? 'ব্যবসা ও অর্থনৈতিক পরামর্শ' : 'Business & Finance Advice'}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">{businessSummary}</p>
        </div>
        <div className="mt-4 pt-3 border-t border-stone-100">
          <Link
            to="/business"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-slate-700 transition-colors"
          >
            <span>
              {lang === 'bn'
                ? '১১টি ব্যবসায়িক সিদ্ধান্তের পূর্ণ বিশ্লেষণ দেখুন'
                : 'View all 11 business decision guides'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </article>
    </section>
  );
};
