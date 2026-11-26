import { TARA_RECOMMENDATIONS } from '../data/recommendations';
import {
  BusinessActivityGuidance,
  LifeCategoryRecommendation,
  TaraNumber,
  TaraRecommendations,
} from '../types/astrology';

export function getTaraRecommendations(taraNumber: TaraNumber): TaraRecommendations {
  return TARA_RECOMMENDATIONS[taraNumber];
}

export function getLifeCategoriesForTara(taraNumber: TaraNumber): LifeCategoryRecommendation[] {
  return TARA_RECOMMENDATIONS[taraNumber].categories;
}

export function getBusinessGuidanceForTara(taraNumber: TaraNumber): BusinessActivityGuidance[] {
  return TARA_RECOMMENDATIONS[taraNumber].businessActivities;
}
