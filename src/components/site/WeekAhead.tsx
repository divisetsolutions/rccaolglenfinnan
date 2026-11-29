'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  CHURCH_NAME,
  buildAgenda,
  formatDate,
  formatMinutes,
  londonNow,
  relativeDay,
  serviceDay,
  type AgendaDay,
  type AgendaEntry,
  type ScheduleItem,
} from '@/lib/schedule';

/** The live answer to "when is Mass?": everything on the day of the next service, then the seven days ahead. */
export function WeekAhead({ items, days = 7, showNext = true }: { items: ScheduleItem[]; days?: number; showNext?: boolean }) {
  const [state, setState] = useState<{
    today: string;
    minutes: number;
    agenda: AgendaDay[];
    glance: { day: AgendaDay; nextId: string | null } | null;
  } | null>(null);

  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const { date, minutes } = londonNow(now);
      setState({ today: date, minutes, agenda: buildAgenda(items, date, days), glance: serviceDay(items, now) });
    };
    compute();
    const timer = setInterval(compute, 60000);
    return () => clearInterval(timer);
  }, [items, days]);

  if (!state) {
    return <div className="h-[420px] animate-pulse rounded-[2rem] bg-mist-2" aria-busy="true" />;
  }

  const { today, minutes, agenda, glance } = state;

  return (
    <div>
      {showNext && (
        <div className="relative overflow-hidden rounded-[2rem] bg-loch p-7 text-mist shadow-lift md:p-10">
          <div aria-hidden className="absolute -right-16 -top-24 h-72 w-56 rounded-t-full border-[18px] border-mist/5" />
          <p className="flex items-center gap-3 font-bold text-gorse">
            <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-gorse" />
            {glance ? glanceLabel(glance.day.date, today) : 'Next service'}
          </p>
          {glance ? (
            <GlanceDay day={glance.day} nextId={glance.nextId} today={today} minutes={minutes} />
          ) : (
            <p className="mt-4 font-display text-3xl">Service times will be posted here shortly.</p>
          )}
        </div>
      )}

      <ol className={`grid gap-3 ${showNext ? 'mt-6' : ''} sm:grid-cols-2 lg:grid-cols-4`}>
        {agenda.map((day) => {
          const isToday = day.date === today;
          return (
            <li
              key={day.date}
              className={`rounded-3xl border-2 p-5 ${isToday ? 'border-gorse bg-white shadow-soft' : 'border-transparent bg-white/70'}`}
            >
              <p className="flex items-baseline justify-between gap-2">
                <span className="font-display text-[1.45rem] font-semibold">{relativeDay(day.date, today)}</span>
                <span className="text-[0.92rem] text-slate">{formatDate(day.date, { day: 'numeric', month: 'short' })}</span>
              </p>
              {day.entries.length === 0 ? (
                <p className="mt-3 text-slate">No services today.</p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {day.entries.map((e) => (
                    <li key={e.id} className={`border-l-4 pl-3 ${e.cancelled ? 'border-heather' : e.parishId === 'caol' ? 'border-pine' : 'border-loch'}`}>
                      {e.cancelled ? (
                        <p className="font-bold text-heather">{e.title}</p>
                      ) : (
                        <p>
                          <span className="font-bold tabular-nums">{formatMinutes(e.minutes)}</span> <span>{e.title}</span>
                        </p>
                      )}
                      <p className="text-[0.92rem] text-slate">{e.parishId === 'caol' ? 'Caol' : 'Glenfinnan'}</p>
                      {e.dated && e.notes && <p className="mt-1 text-[0.92rem] leading-snug text-slate">{e.notes}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
        <li className="flex flex-col justify-between rounded-3xl bg-heather-soft p-5">
          <p className="font-display text-[1.45rem] font-semibold text-heather">Times can change</p>
          <p className="mt-2 text-[0.98rem] text-loch">Funerals, feast days and the priest’s absence all show here first.</p>
          <Link href="/calendar" className="link mt-4 self-start">
            Full Mass times
          </Link>
        </li>
      </ol>
    </div>
  );
}

function glanceLabel(date: string, today: string) {
  const rel = relativeDay(date, today);
  return rel === 'Today' || rel === 'Tomorrow' ? `${rel}, ${formatDate(date)}` : formatDate(date);
}

/** Every service on one day, the next one picked out, finished ones greyed. */
function GlanceDay({ day, nextId, today, minutes }: { day: AgendaDay; nextId: string | null; today: string; minutes: number }) {
  const churches = Array.from(new Set(day.entries.filter((e) => !e.cancelled).map((e) => e.parishId)));
  const finished = (e: AgendaEntry) => day.date === today && e.minutes <= minutes;
  return (
    <div className="mt-5 grid items-end gap-6 md:grid-cols-[1fr_auto]">
      <ul className="divide-y divide-mist/10">
        {day.entries.map((e) => {
          const isNext = e.id === nextId;
          const done = !e.cancelled && finished(e);
          return (
            <li key={e.id} className={`py-3 first:pt-0 md:grid md:grid-cols-[12rem_1fr] md:items-baseline md:gap-x-6 ${done ? 'opacity-50' : ''}`}>
              <span
                className={`block font-display tabular-nums leading-none ${
                  isNext ? 'text-[clamp(2rem,4.6vw,3.4rem)] text-gorse' : 'text-[clamp(1.4rem,2.6vw,1.9rem)]'
                } ${e.cancelled ? 'line-through decoration-heather' : ''}`}
              >
                {formatMinutes(e.minutes)}
              </span>
              <span className="mt-1.5 block md:mt-0">
                <span className={`block text-[1.15rem] leading-snug ${e.cancelled ? 'font-bold text-heather-soft' : 'text-mist'}`}>
                  {e.title}
                  {isNext && <span className="ml-3 rounded-full bg-gorse px-2.5 py-0.5 align-middle text-[0.8rem] font-bold text-loch">Next</span>}
                  {done && <span className="ml-3 align-middle text-[0.85rem] text-mist/80">Finished</span>}
                </span>
                <span className="block text-[0.95rem] text-mist/65">{CHURCH_NAME[e.parishId] ?? e.parishId}</span>
                {e.dated && e.notes && <span className="mt-1 block text-[0.92rem] leading-snug text-mist/65">{e.notes}</span>}
              </span>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col gap-3 justify-self-start">
        {churches.map((c) => (
          <Link key={c} href={`/${c}`} className="btn btn-gorse">
            {churches.length > 1 ? `How to find ${c === 'caol' ? 'Caol' : 'Glenfinnan'}` : 'How to find us'}
          </Link>
        ))}
      </div>
    </div>
  );
}
