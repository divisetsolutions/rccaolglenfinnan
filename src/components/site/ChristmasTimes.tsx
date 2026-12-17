import { CHURCHES } from '@/lib/content';
import { formatDate, formatMinutes, londonNow, parseTime, type ScheduleItem } from '@/lib/schedule';

/**
 * Christmas and New Year services, rendered on the server so visitors and search engines see
 * them weeks ahead (the week-ahead list only reaches seven or fourteen days).
 * Shows from 1 December to 6 January, using the dated entries from 24 December to 1 January.
 */
function season(now = new Date()): { from: string; to: string } | null {
  const { date } = londonNow(now);
  const [y, m, d] = date.split('-').map(Number);
  if (m === 12) return { from: `${y}-12-24`, to: `${y + 1}-01-01` };
  if (m === 1 && d <= 6) return { from: `${y - 1}-12-24`, to: `${y}-01-01` };
  return null;
}

const SHORT: Record<string, string> = Object.fromEntries(
  Object.values(CHURCHES).map((c) => [c.id, `${c.short}, ${c.place.split(',')[0]}`]),
);

export function ChristmasTimes({ items, church, className = '' }: { items: ScheduleItem[]; church?: string; className?: string }) {
  const window = season();
  if (!window) return null;
  const today = londonNow().date;
  const services = items
    .filter((s) => s.specialDate && s.specialDate >= window.from && s.specialDate <= window.to && s.specialDate >= today)
    .filter((s) => !church || s.parishId === church)
    .sort((a, b) => (a.specialDate as string).localeCompare(b.specialDate as string) || parseTime(a.time) - parseTime(b.time));
  if (services.length === 0) return null;

  const days = [...new Set(services.map((s) => s.specialDate as string))];

  return (
    <aside id="christmas" className={`scroll-mt-24 rounded-[2rem] border-2 border-gorse bg-white p-6 md:p-8 ${className}`} aria-labelledby="christmas-heading">
      <h2 id="christmas-heading" className="font-display text-[1.75rem] font-semibold leading-snug md:text-[2rem]">
        {days.some((d) => d.endsWith('-12-31') || d.endsWith('-01-01')) ? 'Christmas and New Year Masses' : 'Christmas Masses'}
      </h2>
      <p className="mt-2 text-slate">Everyone is welcome, visitors and families home for Christmas included.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {days.map((day) => (
          <div key={day}>
            <h3 className="font-bold text-heather">{formatDate(day)}</h3>
            <ul className="mt-2 space-y-2">
              {services
                .filter((s) => s.specialDate === day)
                .map((s) => (
                  <li key={s.id} className="flex gap-3">
                    <span className="w-[4.5rem] shrink-0 font-bold tabular-nums">{formatMinutes(parseTime(s.time))}</span>
                    <span>
                      {s.title}
                      {!church && <span className="block text-[0.95rem] text-slate">{SHORT[s.parishId] ?? s.parishId}</span>}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      {today <= window.from.replace(/-24$/, '-26') && <CarolBooklets church={church} />}
    </aside>
  );
}

/** Christmas Eve carol service booklets (A5 pages, about 0.2 MB each), shown until 26 December. */
const BOOKLETS = [
  { church: 'glenfinnan', label: 'Glenfinnan booklet', href: '/docs/glenfinnan-christmas-carol-service-booklet.pdf' },
  { church: 'caol', label: 'Caol booklet', href: '/docs/caol-christmas-carol-service-booklet.pdf' },
];

function CarolBooklets({ church }: { church?: string }) {
  const list = BOOKLETS.filter((b) => !church || b.church === church);
  return (
    <div className="mt-6 border-t border-gorse pt-5">
      <h3 className="font-bold text-heather">Carol service booklet</h3>
      <p className="mt-1 text-slate">Follow the order of service on your phone, or print your own copy.</p>
      <ul className="mt-3 flex flex-wrap gap-3">
        {list.map((b) => (
          <li key={b.href}>
            <a
              href={b.href}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center whitespace-nowrap rounded-full border-2 border-heather px-4 py-2 font-semibold text-heather hover:bg-heather hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {b.label} <span className="ml-2 text-[0.9rem] font-normal">(PDF)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
