import React from 'react';
import { BusinessGuidanceSection } from '../components/business/BusinessGuidanceSection';
import { useTaraBala } from '../hooks/useTaraBala';

export const BusinessPage: React.FC = () => {
  const { profile, currentTara, recommendations } = useTaraBala();

  if (!currentTara || !recommendations) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-36 bg-white border border-stone-200 rounded-xl" />
        <div className="h-64 bg-white border border-stone-200 rounded-xl" />
      </div>
    );
  }

  return (
    <BusinessGuidanceSection
      tara={currentTara}
      activities={recommendations.businessActivities}
      lang={profile.language}
    />
  );
};
