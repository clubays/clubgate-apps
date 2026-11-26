import { AuspiciousnessLevel } from '../types/astrology';

export interface AuspiciousnessVisual {
  textColor: string;
  surfaceBg: string;
  borderColor: string;
  dotColor: string;
  barColor: string;
  calendarBg: string;
  calendarBorder: string;
}

export function getAuspiciousnessVisual(level: AuspiciousnessLevel): AuspiciousnessVisual {
  switch (level) {
    case 'extremely_auspicious':
      return {
        textColor: 'text-emerald-800',
        surfaceBg: 'bg-emerald-50/70',
        borderColor: 'border-emerald-200',
        dotColor: 'bg-emerald-600',
        barColor: 'bg-emerald-600',
        calendarBg: 'bg-emerald-50/80 hover:bg-emerald-100/80',
        calendarBorder: 'border-emerald-200',
      };
    case 'auspicious':
      return {
        textColor: 'text-blue-800',
        surfaceBg: 'bg-blue-50/70',
        borderColor: 'border-blue-200',
        dotColor: 'bg-blue-600',
        barColor: 'bg-blue-600',
        calendarBg: 'bg-blue-50/80 hover:bg-blue-100/80',
        calendarBorder: 'border-blue-200',
      };
    case 'mixed':
      return {
        textColor: 'text-amber-800',
        surfaceBg: 'bg-amber-50/70',
        borderColor: 'border-amber-200',
        dotColor: 'bg-amber-500',
        barColor: 'bg-amber-500',
        calendarBg: 'bg-amber-50/80 hover:bg-amber-100/80',
        calendarBorder: 'border-amber-200',
      };
    case 'inauspicious':
      return {
        textColor: 'text-orange-800',
        surfaceBg: 'bg-orange-50/70',
        borderColor: 'border-orange-200',
        dotColor: 'bg-orange-500',
        barColor: 'bg-orange-500',
        calendarBg: 'bg-orange-50/80 hover:bg-orange-100/80',
        calendarBorder: 'border-orange-200',
      };
    case 'highly_inauspicious':
      return {
        textColor: 'text-rose-800',
        surfaceBg: 'bg-rose-50/70',
        borderColor: 'border-rose-200',
        dotColor: 'bg-rose-600',
        barColor: 'bg-rose-600',
        calendarBg: 'bg-rose-50/80 hover:bg-rose-100/80',
        calendarBorder: 'border-rose-200',
      };
  }
}
