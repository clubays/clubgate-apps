import React from 'react';
import { CategoryCardsGrid } from '../components/dashboard/CategoryCardsGrid';
import { CurrentStatusHero } from '../components/dashboard/CurrentStatusHero';
import { DailyRecommendationsGrid } from '../components/dashboard/DailyRecommendationsGrid';
import { NakshatraTimelineTable } from '../components/dashboard/NakshatraTimelineTable';
import { useTaraBala } from '../hooks/useTaraBala';

export const Dashboard: React.FC = () => {
  const {
    now,
    profile,
    birthNakshatra,
    state,
    currentTara,
    nextTara,
    recommendations,
    todayTimeline,
    refresh,
  } = useTaraBala();

  const lang = profile.language;

  if (!state || !currentTara || !nextTara || !recommendations) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-64 bg-white border border-stone-200 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="h-48 bg-white border border-stone-200 rounded-xl" />
          <div className="h-48 bg-white border border-stone-200 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <CurrentStatusHero
        now={now}
        state={state}
        currentTara={currentTara}
        nextTara={nextTara}
        birthNakshatra={birthNakshatra}
        birthLocation={profile.birthLocation}
        timeZone={profile.timezone}
        ayanamsa={profile.ayanamsa}
        lang={lang}
        onRefresh={refresh}
      />

      <DailyRecommendationsGrid recommendations={recommendations} lang={lang} />

      <NakshatraTimelineTable
        segments={todayTimeline}
        timeZone={profile.timezone}
        lang={lang}
      />

      <CategoryCardsGrid categories={recommendations.categories} lang={lang} />
    </div>
  );
};
