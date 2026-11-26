import React from 'react';
import { getAllNakshatrasByTara, getBirthNakshatraInfo } from '../../services/taraBalaService';
import { LanguageCode } from '../../types/astrology';
import { getAuspiciousnessVisual } from '../../utils/auspiciousnessStyles';
import { formatNumber } from '../../utils/dateTime';

interface TaraClassificationTableProps {
  birthNakshatraIndex: number;
  lang: LanguageCode;
}

export const TaraClassificationTable: React.FC<TaraClassificationTableProps> = ({
  birthNakshatraIndex,
  lang,
}) => {
  const birthNakshatra = getBirthNakshatraInfo(birthNakshatraIndex);
  const groups = getAllNakshatrasByTara(birthNakshatraIndex);

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          {lang === 'bn'
            ? `${birthNakshatra.nameBn} জন্ম নক্ষত্রের ২৭ নক্ষত্রের তারা বিন্যাস`
            : `Complete 27-Nakshatra Tara Classification (${birthNakshatra.nameEn})`}
        </h2>
        <p className="text-sm text-slate-500 mt-0.5">
          {lang === 'bn'
            ? 'জন্ম নক্ষত্রকে ১ নম্বর ধরে ২৭টি নক্ষত্র ৯টি তারা শ্রেণিতে বিন্যস্ত।'
            : 'Counting from your Birth Nakshatra as position 1 across the 9-Tara cycle.'}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-200 text-xs font-medium text-slate-500">
              <th className="py-2.5 pr-4">{lang === 'bn' ? 'ক্রম' : '#'}</th>
              <th className="py-2.5 px-4">{lang === 'bn' ? 'তারা' : 'Tara'}</th>
              <th className="py-2.5 px-4">{lang === 'bn' ? 'শুভাশুভ' : 'Auspiciousness'}</th>
              <th className="py-2.5 pl-4">{lang === 'bn' ? 'সংশ্লিষ্ট ৩টি নক্ষত্র' : 'Mapped Nakshatras'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-sm">
            {groups.map(({ tara, nakshatras }) => {
              const visual = getAuspiciousnessVisual(tara.auspiciousness);
              return (
                <tr key={tara.number} className="hover:bg-stone-50/60">
                  <td className="py-2.5 pr-4 font-mono tabular-nums text-slate-500">
                    {formatNumber(tara.number, lang)}
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                    {lang === 'bn' ? tara.nameBn : tara.nameEn}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 font-medium ${visual.textColor}`}>
                      <span className={`w-2 h-2 rounded-full ${visual.dotColor}`} aria-hidden="true" />
                      {lang === 'bn' ? tara.auspiciousnessLabelBn : tara.auspiciousnessLabelEn}
                    </span>
                  </td>
                  <td className="py-2.5 pl-4 text-slate-700">
                    {nakshatras.map((n) => (lang === 'bn' ? n.nameBn : n.nameEn)).join(', ')}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
