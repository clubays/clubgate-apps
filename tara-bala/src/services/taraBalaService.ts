import { getNakshatraByIndex, NAKSHATRAS } from '../data/nakshatras';
import { TARA_CATEGORIES, TARA_LIST } from '../data/taraCategories';
import { NakshatraInfo, TaraCategoryInfo, TaraNumber } from '../types/astrology';

/**
 * Calculates Tara Number (1..9) counting from Birth Nakshatra (position 1).
 * Formula: ((Current Nakshatra Index - Birth Nakshatra Index + 27) % 27) % 9 + 1
 */
export function calculateTaraNumber(
  currentNakshatraIndex: number,
  birthNakshatraIndex: number
): TaraNumber {
  const curr = ((currentNakshatraIndex % 27) + 27) % 27;
  const birth = ((birthNakshatraIndex % 27) + 27) % 27;
  const taraNum = (((curr - birth + 27) % 27) % 9) + 1;
  return taraNum as TaraNumber;
}

export function getTaraCategory(
  currentNakshatraIndex: number,
  birthNakshatraIndex: number
): TaraCategoryInfo {
  const taraNum = calculateTaraNumber(currentNakshatraIndex, birthNakshatraIndex);
  return TARA_CATEGORIES[taraNum];
}

export interface TaraNakshatraGroup {
  tara: TaraCategoryInfo;
  nakshatras: NakshatraInfo[];
}

/**
 * Returns the complete 9-Tara × 3-Nakshatra classification for a given Birth Nakshatra.
 */
export function getAllNakshatrasByTara(birthNakshatraIndex: number): TaraNakshatraGroup[] {
  const birth = ((birthNakshatraIndex % 27) + 27) % 27;
  return TARA_LIST.map((tara) => {
    const offset = tara.number - 1;
    const nakshatras: NakshatraInfo[] = [
      getNakshatraByIndex(birth + offset),
      getNakshatraByIndex(birth + offset + 9),
      getNakshatraByIndex(birth + offset + 18),
    ];
    return {
      tara,
      nakshatras,
    };
  });
}

export function getBirthNakshatraInfo(birthNakshatraIndex: number): NakshatraInfo {
  return NAKSHATRAS[((birthNakshatraIndex % 27) + 27) % 27];
}
