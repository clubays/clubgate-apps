import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LanguageCode, TimelineSegment } from '../../types/astrology';
import { getAuspiciousnessVisual } from '../../utils/auspiciousnessStyles';
import { formatTime } from '../../utils/dateTime';

interface NakshatraTimelineTableProps {
  segments: TimelineSegment[];
  timeZone: string;
  lang: LanguageCode;
  showCalendarLink?: boolean;
}

export const NakshatraTimelineTable: React.FC<NakshatraTimelineTableProps> = ({
  segments,
  timeZone,
  lang,
  showCalendarLink = true,
}) => {
  return (
    <section
      aria-label={lang === 'bn' ? 'নক্ষত্র পরিবর্তনের সময়সূচি' : 'Nakshatra Transition Timeline'}
      className="bg-white border border-stone-200 rounded-xl p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {lang === 'bn' ? 'আজকের নক্ষত্র পরিবর্তনের সময়সূচি' : "Today's Nakshatra Timeline"}
          </h2>
          <p className="text-sm text-slate-500">
            {lang === 'bn'
              ? 'জ্যোতির্বৈজ্ঞানিক গণনা অনুযায়ী আজকের চন্দ্র নক্ষত্র ও তারা বল পর্যায়।'
              : 'Calculated sidereal Moon transitions and corresponding Tara Bala intervals.'}
          </p>
        </div>

        {showCalendarLink && (
          <Link
            to="/calendar"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-slate-700 whitespace-nowrap shrink-0"
          >
            <span>{lang === 'bn' ? 'আগামী ৩০ দিনের পূর্বাভাস' : '30-Day Forecast'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-200 text-xs font-medium text-slate-500">
              <th className="py-2.5 pr-4">{lang === 'bn' ? 'সময়সীমা' : 'Time Interval'}</th>
              <th className="py-2.5 px-4">{lang === 'bn' ? 'চন্দ্র নক্ষত্র' : 'Moon Nakshatra'}</th>
              <th className="py-2.5 px-4">{lang === 'bn' ? 'তারা বল' : 'Tara'}</th>
              <th className="py-2.5 pl-4 text-right">{lang === 'bn' ? 'শুভাশুভ' : 'Auspiciousness'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-sm">
            {segments.map((seg, idx) => {
              const visual = getAuspiciousnessVisual(seg.tara.auspiciousness);
              const startLabel = formatTime(seg.startTime, timeZone, lang);
              const endLabel = seg.endsAtMidnight
                ? lang === 'bn'
                  ? 'রাত ১২:০০ (পরবর্তী দিন)'
                  : '12:00 AM (Next day)'
                : formatTime(seg.endTime, timeZone, lang);

              return (
                <tr
                  key={`${seg.nakshatra.id}-${idx}`}
                  className={seg.isCurrent ? 'bg-stone-50/90 font-medium' : 'hover:bg-stone-50/50'}
                >
                  <td className="py-3 pr-4 font-mono tabular-nums text-slate-700 whitespace-nowrap">
                    {startLabel} – {endLabel}
                  </td>
                  <td className="py-3 px-4 text-slate-900">
                    {lang === 'bn' ? seg.nakshatra.nameBn : seg.nakshatra.nameEn}
                    {seg.isCurrent && (
                      <span className="ml-2 text-xs text-slate-500 font-normal">
                        ({lang === 'bn' ? 'চলমান' : 'Active'})
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-800">
                    {lang === 'bn' ? seg.tara.nameBn : seg.tara.nameEn}
                  </td>
                  <td className="py-3 pl-4 text-right whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 font-medium ${visual.textColor}`}>
                      <span className={`w-2 h-2 rounded-full ${visual.dotColor}`} aria-hidden="true" />
                      {lang === 'bn'
                        ? seg.tara.auspiciousnessLabelBn
                        : seg.tara.auspiciousnessLabelEn}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
