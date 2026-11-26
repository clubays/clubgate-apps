import React, { useMemo, useState } from 'react';
import { Check, Search, ShieldAlert } from 'lucide-react';
import { BusinessActivityGuidance, LanguageCode, TaraCategoryInfo } from '../../types/astrology';
import { getAuspiciousnessVisual } from '../../utils/auspiciousnessStyles';

interface BusinessGuidanceSectionProps {
  tara: TaraCategoryInfo;
  activities: BusinessActivityGuidance[];
  lang: LanguageCode;
  compact?: boolean;
}

export const BusinessGuidanceSection: React.FC<BusinessGuidanceSectionProps> = ({
  tara,
  activities,
  lang,
  compact = false,
}) => {
  const [filter, setFilter] = useState<'all' | 'favourable' | 'caution'>('all');
  const [query, setQuery] = useState('');
  const visual = getAuspiciousnessVisual(tara.auspiciousness);

  const filtered = useMemo(() => {
    return activities.filter((item) => {
      if (filter === 'favourable' && !item.isFavourable) return false;
      if (filter === 'caution' && item.isFavourable) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const text = `${item.activityBn} ${item.activityEn} ${item.reasonBn} ${item.reasonEn}`.toLowerCase();
        return text.includes(q);
      }
      return true;
    });
  }, [activities, filter, query]);

  const favourableCount = activities.filter((a) => a.isFavourable).length;

  return (
    <section
      aria-label={lang === 'bn' ? 'ব্যক্তিগত ব্যবসায়িক নির্দেশিকা' : 'Personalized Business Guidance'}
      className="space-y-6"
    >
      {/* Header & Interactive Controls */}
      <div className="bg-white border border-stone-200 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {lang === 'bn' ? 'বর্তমান তারা বল ভিত্তিক বিশ্লেষণ' : 'Tara-Based Business Matrix'}
            </p>
            <div className="flex flex-wrap items-baseline gap-3 mt-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-950">
                {lang === 'bn' ? 'ব্যবসায়িক সিদ্ধান্ত নির্দেশিকা' : 'Business Decision Guide'}
              </h1>
              <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${visual.textColor}`}>
                <span className={`w-2 h-2 rounded-full ${visual.dotColor}`} aria-hidden="true" />
                {lang === 'bn'
                  ? `${tara.nameBn} (${tara.auspiciousnessLabelBn})`
                  : `${tara.nameEn} (${tara.auspiciousnessLabelEn})`}
              </span>
            </div>
            <p className="text-sm text-slate-600 mt-1.5">
              {lang === 'bn'
                ? `আজ ১১টি প্রধান ব্যবসায়িক কার্যক্রমের মধ্যে ${favourableCount}টি ঐতিহ্যগতভাবে অনুকূল অবস্থানে রয়েছে।`
                : `${favourableCount} of 11 core business activities are traditionally favourable under today’s alignment.`}
            </p>
          </div>

          {!compact && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={lang === 'bn' ? 'কার্যক্রম খুঁজুন...' : 'Filter activities...'}
                  className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              {/* Segmented Filter */}
              <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-lg shrink-0">
                {(
                  [
                    { key: 'all', bn: 'সবগুলো', en: 'All' },
                    { key: 'favourable', bn: 'অনুকূল', en: 'Favourable' },
                    { key: 'caution', bn: 'সতর্কতা', en: 'Caution' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filter === tab.key
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lang === 'bn' ? tab.bn : tab.en}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-8 text-center">
          <p className="text-sm text-slate-600">
            {lang === 'bn'
              ? 'নির্বাচিত ফিল্টারে কোনো ব্যবসায়িক কার্যক্রম পাওয়া যায়নি।'
              : 'No business activities match the selected filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-3 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
          >
            {lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-stone-100">
                  <h2 className="text-base sm:text-lg font-semibold text-slate-900">
                    {lang === 'bn' ? item.activityBn : item.activityEn}
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 mt-1 ${
                      item.isFavourable ? 'text-emerald-700' : 'text-orange-700'
                    }`}
                  >
                    {item.isFavourable ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <ShieldAlert className="w-3.5 h-3.5" />
                    )}
                    {lang === 'bn' ? item.statusLabelBn : item.statusLabelEn}
                  </span>
                </div>

                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {lang === 'bn' ? 'কেন অনুকূল বা সতর্কতাপূর্ণ' : 'Traditional Rationale'}
                    </dt>
                    <dd className="text-slate-700 mt-0.5 leading-relaxed">
                      {lang === 'bn' ? item.reasonBn : item.reasonEn}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {lang === 'bn' ? 'সতর্কতা ও করণীয়' : 'Precautions to Take'}
                    </dt>
                    <dd className="text-slate-700 mt-0.5 leading-relaxed">
                      {lang === 'bn' ? item.precautionsBn : item.precautionsEn}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {lang === 'bn' ? 'আজকের বিকল্প কার্যক্রম' : 'Alternative Activities Today'}
                    </dt>
                    <dd className="text-slate-700 mt-0.5 leading-relaxed">
                      {lang === 'bn' ? item.alternativeBn : item.alternativeEn}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
