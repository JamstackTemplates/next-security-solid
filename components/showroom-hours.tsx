import type { OpeningHours } from '../lib/hours';
import { OpenBadge } from './open-badge';
import { TimeZoneNote } from './time-zone-note';

function groupHours(hours: readonly OpeningHours[]) {
  const groups: { label: string; schedule: string }[] = [];
  for (const entry of hours) {
    const schedule = entry.opens && entry.closes ? `${entry.opens}–${entry.closes}` : 'Closed';
    const prev = groups[groups.length - 1];
    if (prev && prev.schedule === schedule) {
      const firstDay = prev.label.split('–')[0];
      prev.label = `${firstDay}–${entry.day}`;
    } else {
      groups.push({ label: entry.day, schedule });
    }
  }
  return groups;
}

export function ShowroomHours({
  hours,
  compact = false,
}: {
  hours: readonly OpeningHours[];
  compact?: boolean;
}) {
  if (!hours.length) return null;
  const rows = compact
    ? groupHours(hours)
    : hours.map(entry => ({
        label: entry.day,
        schedule: entry.opens && entry.closes ? `${entry.opens}–${entry.closes}` : 'Closed',
      }));

  return (
    <div>
      <div className="inline-flex items-center border border-line-strong bg-recessed px-3 py-1 font-mono text-xs font-semibold text-ink">
        <OpenBadge hours={hours} />
      </div>

      <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
        {rows.map(row => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-1.5">
            <dt className="font-medium text-ink">{row.label}</dt>
            <dd className="mono-label text-muted">{row.schedule}</dd>
          </div>
        ))}
      </dl>

      <TimeZoneNote />
    </div>
  );
}
