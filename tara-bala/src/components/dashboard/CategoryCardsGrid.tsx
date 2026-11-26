import React from 'react';
import {
  BookOpen,
  Briefcase,
  Compass,
  HeartPulse,
  Plane,
  Sparkles,
  Users,
} from 'lucide-react';
import { LanguageCode, LifeCategoryRecommendation } from '../../types/astrology';

interface CategoryCardsGridProps {
  categories: LifeCategoryRecommendation[];
  lang: LanguageCode;
}

const CATEGORY_ICONS: Record<LifeCategoryRecommendation['id'], React.ReactNode> = {
  business_finance: <Briefcase className="w-4 h-4 text-slate-600" />,
  career_productivity: <Compass className="w-4 h-4 text-slate-600" />,
  relationships: <Users className="w-4 h-4 text-slate-600" />,
  health_wellness: <HeartPulse className="w-4 h-4 text-slate-600" />,
  travel: <Plane className="w-4 h-4 text-slate-600" />,
  education_learning: <BookOpen className="w-4 h-4 text-slate-600" />,
  personal_development: <Sparkles className="w-4 h-4 text-slate-600" />,
};

export const CategoryCardsGrid: React.FC<CategoryCardsGridProps> = ({ categories, lang }) => {
  return (
    <section aria-label={lang === 'bn' ? 'জীবনের ক্ষেত্রভিত্তিক পরামর্শ' : 'Category Guidance'}>
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-900">
          {lang === 'bn' ? 'ক্ষেত্রভিত্তিক দৈনিক পরামর্শ' : 'Guidance by Life Area'}
        </h2>
        <p className="text-sm text-slate-500 mt-0.5">
          {lang === 'bn'
            ? 'আপনার আজকের তারা বল অনুযায়ী প্রতিটি গুরুত্বপূর্ণ ক্ষেত্রের দিকনির্দেশনা।'
            : 'Tailored guidance across seven everyday domains for today’s Tara alignment.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const actions = lang === 'bn' ? cat.actionsBn : cat.actionsEn;
          return (
            <article
              key={cat.id}
              className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  {CATEGORY_ICONS[cat.id]}
                  <h3 className="text-base font-semibold text-slate-900">
                    {lang === 'bn' ? cat.titleBn : cat.titleEn}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'bn' ? cat.summaryBn : cat.summaryEn}
                </p>
              </div>
              <ul className="mt-4 pt-3 border-t border-stone-100 space-y-1.5 text-xs sm:text-sm text-slate-700">
                {actions.map((act, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
};
