import { CheckCircle2, RefreshCcw, XCircle } from 'lucide-react';

import { Page, ScreenHeader, SectionLabel, StatusChip } from '../components/ui';
import { attendance, type AttendanceRecord } from '../data/sample';
import { fromKey, monthYear, weekdayShort } from '../lib/dates';

export function AttendanceScreen() {
  const present = attendance.filter((a) => a.status === 'present').length;
  const absent = attendance.filter((a) => a.status === 'absent').length;
  const coverUps = attendance.filter((a) => a.coverUp).length;
  const months = new Map<string, AttendanceRecord[]>();
  for (const a of [...attendance].sort((x, y) => y.day.localeCompare(x.day))) {
    const key = monthYear(a.day);
    months.set(key, [...(months.get(key) ?? []), a]);
  }
  return (
    <div>
      <ScreenHeader title="Attendance" />
      <Page>
        <dl className="grid grid-cols-3 gap-3">
          <Stat value={present} label="Present" colour="text-[#14713f]" />
          <Stat value={absent} label="Absent" colour="text-brand-ink" />
          <Stat value={coverUps} label="Cover-Up" colour="text-slate" />
        </dl>
        {[...months.entries()].map(([month, records]) => (
          <section key={month} aria-label={month} className="space-y-2">
            <SectionLabel>{month}</SectionLabel>
            <ul className="card divide-y divide-line overflow-hidden">
              {records.map((r) => (
                <li key={r.day + r.batch} className="flex items-center gap-3 p-3.5">
                  <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-slate-soft text-slate">
                    <span className="font-display text-base leading-none font-black">{fromKey(r.day).getDate()}</span>
                    <span className="text-[9px]">{weekdayShort(r.day)}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs leading-snug text-ink">{r.batch}</p>
                    {r.coverUp ? (
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-slate">
                        <RefreshCcw size={10} aria-hidden="true" /> Cover-Up
                      </span>
                    ) : null}
                  </div>
                  {r.status === 'present' ? (
                    <StatusChip tone="green">
                      <CheckCircle2 size={12} aria-hidden="true" /> Present
                    </StatusChip>
                  ) : (
                    <StatusChip tone="red">
                      <XCircle size={12} aria-hidden="true" /> Absent
                    </StatusChip>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Page>
    </div>
  );
}

function Stat({ value, label, colour }: { value: number; label: string; colour: string }) {
  return (
    <div className="card flex flex-col-reverse p-3">
      <dt className="text-[11px] text-muted">{label}</dt>
      <dd className={`font-display text-2xl font-black ${colour}`}>{value}</dd>
    </div>
  );
}
