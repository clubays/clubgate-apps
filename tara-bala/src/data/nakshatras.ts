import { NakshatraInfo } from '../types/astrology';

const NAKSHATRA_SPAN = 360 / 27; // 13°20' = 13.3333333333°

const RAW_NAKSHATRAS: Array<{
  id: string;
  nameEn: string;
  nameBn: string;
  lordEn: string;
  lordBn: string;
  deityEn: string;
  deityBn: string;
}> = [
  { id: 'ashwini', nameEn: 'Ashwini', nameBn: 'অশ্বিনী', lordEn: 'Ketu', lordBn: 'কেতু', deityEn: 'Ashwini Kumaras', deityBn: 'অশ্বিনীকুমারদ্বয়' },
  { id: 'bharani', nameEn: 'Bharani', nameBn: 'ভরণী', lordEn: 'Venus', lordBn: 'শুক্র', deityEn: 'Yama', deityBn: 'যম' },
  { id: 'krittika', nameEn: 'Krittika', nameBn: 'কৃত্তিকা', lordEn: 'Sun', lordBn: 'রবি', deityEn: 'Agni', deityBn: 'অগ্নি' },
  { id: 'rohini', nameEn: 'Rohini', nameBn: 'রোহিণী', lordEn: 'Moon', lordBn: 'চন্দ্র', deityEn: 'Brahma', deityBn: 'ব্রহ্মা' },
  { id: 'mrigashira', nameEn: 'Mrigashira', nameBn: 'মৃগশিরা', lordEn: 'Mars', lordBn: 'মঙ্গল', deityEn: 'Soma', deityBn: 'সোম' },
  { id: 'ardra', nameEn: 'Ardra', nameBn: 'আর্দ্রা', lordEn: 'Rahu', lordBn: 'রাহু', deityEn: 'Rudra', deityBn: 'রুদ্র' },
  { id: 'punarvasu', nameEn: 'Punarvasu', nameBn: 'পুনর্বসু', lordEn: 'Jupiter', lordBn: 'বৃহস্পতি', deityEn: 'Aditi', deityBn: 'অদিতি' },
  { id: 'pushya', nameEn: 'Pushya', nameBn: 'পুষ্যা', lordEn: 'Saturn', lordBn: 'শনি', deityEn: 'Brihaspati', deityBn: 'বৃহস্পতি' },
  { id: 'ashlesha', nameEn: 'Ashlesha', nameBn: 'অশ্লেষা', lordEn: 'Mercury', lordBn: 'বুধ', deityEn: 'Sarpa', deityBn: 'সর্প' },
  { id: 'magha', nameEn: 'Magha', nameBn: 'মঘা', lordEn: 'Ketu', lordBn: 'কেতু', deityEn: 'Pitris', deityBn: 'পিতৃগণ' },
  { id: 'purva_phalguni', nameEn: 'Purva Phalguni', nameBn: 'পূর্বফল্গুনী', lordEn: 'Venus', lordBn: 'শুক্র', deityEn: 'Bhaga', deityBn: 'ভগ' },
  { id: 'uttara_phalguni', nameEn: 'Uttara Phalguni', nameBn: 'উত্তরফল্গুনী', lordEn: 'Sun', lordBn: 'রবি', deityEn: 'Aryaman', deityBn: 'অর্যমা' },
  { id: 'hasta', nameEn: 'Hasta', nameBn: 'হস্তা', lordEn: 'Moon', lordBn: 'চন্দ্র', deityEn: 'Savitr', deityBn: 'সবিতা' },
  { id: 'chitra', nameEn: 'Chitra', nameBn: 'চিত্রা', lordEn: 'Mars', lordBn: 'মঙ্গল', deityEn: 'Tvashtar', deityBn: 'ত্বষ্টা' },
  { id: 'swati', nameEn: 'Swati', nameBn: 'স্বাতী', lordEn: 'Rahu', lordBn: 'রাহু', deityEn: 'Vayu', deityBn: 'বায়ু' },
  { id: 'vishakha', nameEn: 'Vishakha', nameBn: 'বিশাখা', lordEn: 'Jupiter', lordBn: 'বৃহস্পতি', deityEn: 'Indra-Agni', deityBn: 'ইন্দ্রাগ্নি' },
  { id: 'anuradha', nameEn: 'Anuradha', nameBn: 'অনুরাধা', lordEn: 'Saturn', lordBn: 'শনি', deityEn: 'Mitra', deityBn: 'মিত্র' },
  { id: 'jyeshtha', nameEn: 'Jyeshtha', nameBn: 'জ্যেষ্ঠা', lordEn: 'Mercury', lordBn: 'বুধ', deityEn: 'Indra', deityBn: 'ইন্দ্র' },
  { id: 'mula', nameEn: 'Mula', nameBn: 'মূলা', lordEn: 'Ketu', lordBn: 'কেতু', deityEn: 'Nirriti', deityBn: 'নিরৃতি' },
  { id: 'purva_ashadha', nameEn: 'Purva Ashadha', nameBn: 'পূর্বাষাঢ়া', lordEn: 'Venus', lordBn: 'শুক্র', deityEn: 'Apas', deityBn: 'অপঃ' },
  { id: 'uttara_ashadha', nameEn: 'Uttara Ashadha', nameBn: 'উত্তরাষাঢ়া', lordEn: 'Sun', lordBn: 'রবি', deityEn: 'Vishvadevas', deityBn: 'বিশ্বদেব' },
  { id: 'shravana', nameEn: 'Shravana', nameBn: 'শ্রবণা', lordEn: 'Moon', lordBn: 'চন্দ্র', deityEn: 'Vishnu', deityBn: 'বিষ্ণু' },
  { id: 'dhanishtha', nameEn: 'Dhanishtha', nameBn: 'ধনিষ্ঠা', lordEn: 'Mars', lordBn: 'মঙ্গল', deityEn: 'Vasus', deityBn: 'বসুগণ' },
  { id: 'shatabhisha', nameEn: 'Shatabhisha', nameBn: 'শতভিষা', lordEn: 'Rahu', lordBn: 'রাহু', deityEn: 'Varuna', deityBn: 'বরুণ' },
  { id: 'purva_bhadrapada', nameEn: 'Purva Bhadrapada', nameBn: 'পূর্বভাদ্রপদ', lordEn: 'Jupiter', lordBn: 'বৃহস্পতি', deityEn: 'Aja Ekapada', deityBn: 'অজ একপাদ' },
  { id: 'uttara_bhadrapada', nameEn: 'Uttara Bhadrapada', nameBn: 'উত্তরভাদ্রপদ', lordEn: 'Saturn', lordBn: 'শনি', deityEn: 'Ahir Budhnya', deityBn: 'অহির বুধ্ন্য' },
  { id: 'revati', nameEn: 'Revati', nameBn: 'রেবতী', lordEn: 'Mercury', lordBn: 'বুধ', deityEn: 'Pushan', deityBn: 'পূষা' },
];

export const NAKSHATRAS: NakshatraInfo[] = RAW_NAKSHATRAS.map((item, index) => ({
  ...item,
  index,
  startDegree: index * NAKSHATRA_SPAN,
  endDegree: (index + 1) * NAKSHATRA_SPAN,
}));

export const VISHAKHA_INDEX = 15;

export function getNakshatraByIndex(index: number): NakshatraInfo {
  const normalized = ((index % 27) + 27) % 27;
  return NAKSHATRAS[normalized];
}
