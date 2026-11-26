export type LanguageCode = 'bn' | 'en';

export type AyanamsaType = 'lahiri' | 'raman' | 'kp' | 'fagan_bradley';

export type AuspiciousnessLevel =
  | 'extremely_auspicious'
  | 'auspicious'
  | 'mixed'
  | 'inauspicious'
  | 'highly_inauspicious';

export type TaraNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface NakshatraInfo {
  index: number; // 0 to 26
  id: string;
  nameEn: string;
  nameBn: string;
  lordEn: string;
  lordBn: string;
  deityEn: string;
  deityBn: string;
  startDegree: number;
  endDegree: number;
}

export interface TaraCategoryInfo {
  number: TaraNumber;
  id: string;
  nameEn: string;
  nameBn: string;
  shortDescEn: string;
  shortDescBn: string;
  auspiciousness: AuspiciousnessLevel;
  auspiciousnessLabelEn: string;
  auspiciousnessLabelBn: string;
}

export interface NotificationPreferences {
  enabled: boolean;
  onNakshatraChange: boolean;
  onTaraChange: boolean;
  dailyMorningSummary: boolean;
  upcomingTransitionAlert: boolean;
  leadMinutesBeforeTransition: number;
}

export interface UserProfile {
  birthNakshatraIndex: number; // Default 15 (Vishakha)
  birthLocation: string;
  timezone: string; // Default 'Asia/Kolkata'
  language: LanguageCode; // Default 'bn'
  ayanamsa: AyanamsaType; // Default 'lahiri'
  notifications: NotificationPreferences;
}

export interface MoonPositionSnapshot {
  timestamp: Date;
  tropicalLongitude: number;
  siderealLongitude: number;
  ayanamsaDegrees: number;
  nakshatraIndex: number;
  pada: 1 | 2 | 3 | 4;
  degreeInNakshatra: number;
  progressPercent: number;
  isFallback: boolean;
  errorMessage?: string;
}

export interface NakshatraState {
  currentNakshatra: NakshatraInfo;
  nextNakshatra: NakshatraInfo;
  startTime: Date;
  endTime: Date;
  position: MoonPositionSnapshot;
  lastUpdated: Date;
  isStale: boolean;
  error?: string;
}

export interface TimelineSegment {
  startTime: Date;
  endTime: Date;
  nakshatra: NakshatraInfo;
  tara: TaraCategoryInfo;
  isCurrent: boolean;
  startsAtMidnight: boolean;
  endsAtMidnight: boolean;
}

export interface LifeCategoryRecommendation {
  id:
    | 'business_finance'
    | 'career_productivity'
    | 'relationships'
    | 'health_wellness'
    | 'travel'
    | 'education_learning'
    | 'personal_development';
  titleBn: string;
  titleEn: string;
  summaryBn: string;
  summaryEn: string;
  actionsBn: string[];
  actionsEn: string[];
}

export interface BusinessActivityGuidance {
  id: string;
  activityBn: string;
  activityEn: string;
  isFavourable: boolean;
  statusLabelBn: string;
  statusLabelEn: string;
  reasonBn: string;
  reasonEn: string;
  precautionsBn: string;
  precautionsEn: string;
  alternativeBn: string;
  alternativeEn: string;
}

export interface TaraRecommendations {
  taraNumber: TaraNumber;
  recommendedBn: string[];
  recommendedEn: string[];
  avoidBn: string[];
  avoidEn: string[];
  specialAdviceBn: string;
  specialAdviceEn: string;
  businessFinanceSummaryBn: string;
  businessFinanceSummaryEn: string;
  categories: LifeCategoryRecommendation[];
  businessActivities: BusinessActivityGuidance[];
}

export interface DailyForecastItem {
  dateStr: string; // YYYY-MM-DD in user's timezone
  dateUtcNoon: Date;
  primaryNakshatra: NakshatraInfo;
  primaryTara: TaraCategoryInfo;
  segments: TimelineSegment[];
  shortRecommendationBn: string;
  shortRecommendationEn: string;
}
