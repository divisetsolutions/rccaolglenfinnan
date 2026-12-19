// Structured data (schema.org) that tells Google and AI tools who we are and when Mass is.
// Every node has an @id so the pieces on different pages join up into one picture.

import { CHURCHES, PARISH } from '@/lib/content';
import { formatMinutes, weeklyPattern, type ScheduleItem } from '@/lib/schedule';

export const PARISH_ID = `${PARISH.url}/#parish`;
export const PRIEST_ID = `${PARISH.url}/#parish-priest`;
const WEBSITE_ID = `${PARISH.url}/#website`;
const churchId = (slug: string) => `${PARISH.url}${slug}#church`;

const DIOCESE = { '@type': 'Organization', name: 'Roman Catholic Diocese of Argyll and the Isles', url: 'https://www.rcdai.org.uk' };

/** Pages elsewhere that describe the same church (identity only; our times are the correct ones). */
const SAME_AS: Record<string, string[]> = {
  glenfinnan: ['https://www.scotlandschurchestrust.org.uk/church/st-mary-and-st-finnan-glenfinnan/'],
};

/** Services worth publishing: Mass, confession and adoration (not private visits to the sick). */
const isPublicService = (title: string) => /mass|reconciliation|confession|adoration/i.test(title);

/** The usual week at one church as public services, Sunday first. */
export function usualServices(schedule: ScheduleItem[], church: string) {
  return weeklyPattern(schedule, church).flatMap((day) =>
    day.entries.filter((e) => isPublicService(e.title)).map((e) => ({ weekday: day.weekday, minutes: e.minutes, title: e.title })),
  );
}

/** "10:00 am" style times of Sunday Mass at one church. */
export function sundayMassTimes(schedule: ScheduleItem[], church: string): string[] {
  return usualServices(schedule, church)
    .filter((s) => s.weekday === 'Sunday' && /mass/i.test(s.title))
    .map((s) => formatMinutes(s.minutes));
}

const hhmm = (mins: number) => `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}:00`;

const WEEKDAY_INDEX: Record<string, number> = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };

/** UK clock offset ("+00:00" in winter, "+01:00" in summer) on a given calendar day. */
function londonOffset(y: number, m: number, d: number): string {
  const name = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', timeZoneName: 'shortOffset' })
    .formatToParts(new Date(Date.UTC(y, m - 1, d, 12)))
    .find((p) => p.type === 'timeZoneName')?.value ?? 'GMT';
  // Servers word this as "GMT", "GMT+0" or "GMT+1"; read the number rather than the label.
  const hours = Number(name.replace(/^GMT/, '').split(':')[0] || 0);
  return hours === 1 ? '+01:00' : '+00:00';
}

/**
 * Next time this weekly service happens, as an ISO date-time with the UK offset.
 * Google's event checks need a real startDate even for a weekly service; the page is
 * rebuilt every few minutes, so this always points at the coming week.
 */
function nextOccurrence(weekday: string, mins: number, plusMins = 0, now = new Date()): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'long', hourCycle: 'h23' })
      .formatToParts(now).map((p) => [p.type, p.value]),
  );
  const today = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day));
  const nowMins = +parts.hour * 60 + +parts.minute;
  let ahead = (WEEKDAY_INDEX[weekday] - WEEKDAY_INDEX[parts.weekday] + 7) % 7;
  if (ahead === 0 && nowMins >= mins) ahead = 7;
  const day = new Date(today.getTime() + ahead * 86400000);
  const total = mins + plusMins;
  const y = day.getUTCFullYear(), m = day.getUTCMonth() + 1, d = day.getUTCDate();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${y}-${pad(m)}-${pad(d)}T${pad(Math.floor(total / 60))}:${pad(total % 60)}:00${londonOffset(y, m, d)}`;
}

/** Rough length of each kind of service, for endDate. */
const serviceLength = (title: string) => (/adoration/i.test(title) ? 30 : /reconciliation|confession/i.test(title) ? 20 : 60);

function churchNode(c: (typeof CHURCHES)[keyof typeof CHURCHES], schedule?: ScheduleItem[]) {
  const node: Record<string, unknown> = {
    '@type': 'CatholicChurch',
    '@id': churchId(c.slug),
    name: `${c.name}, ${c.place}`,
    url: `${PARISH.url}${c.slug}`,
    image: `${PARISH.url}${c.hero}`,
    description: c.summary,
    telephone: '+441397719281',
    email: c.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.address[0],
      addressLocality: c.id === 'caol' ? 'Fort William' : 'Glenfinnan',
      addressRegion: 'Highland',
      postalCode: c.address[c.address.length - 1],
      addressCountry: 'GB',
    },
    geo: { '@type': 'GeoCoordinates', latitude: c.lat, longitude: c.lng },
    hasMap: c.map,
    isAccessibleForFree: true,
    publicAccess: true,
    parentOrganization: { '@id': PARISH_ID },
  };
  if (SAME_AS[c.id]) node.sameAs = SAME_AS[c.id];
  if (schedule) {
    const services = usualServices(schedule, c.id);
    if (services.length) {
      node.event = services.map((s) => ({
        '@type': 'Event',
        name: `${s.title} at ${c.name}, ${c.place}`,
        description: `${s.title} every ${s.weekday} at ${formatMinutes(s.minutes)} at ${c.name}, ${c.place}. All are welcome. Changes for feast days are shown on the parish calendar.`,
        startDate: nextOccurrence(s.weekday, s.minutes),
        endDate: nextOccurrence(s.weekday, s.minutes, serviceLength(s.title)),
        eventStatus: 'https://schema.org/EventScheduled',
        image: `${PARISH.url}${c.hero}`,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        isAccessibleForFree: true,
        location: { '@id': churchId(c.slug) },
        organizer: { '@id': PARISH_ID },
        eventSchedule: {
          '@type': 'Schedule',
          repeatFrequency: 'P1W',
          byDay: `https://schema.org/${s.weekday}`,
          startTime: hhmm(s.minutes),
          scheduleTimezone: 'Europe/London',
        },
      }));
    }
  }
  return node;
}

/** Site-wide: the parish, the website, the parish priest and both churches. */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': PARISH_ID,
        name: PARISH.full,
        alternateName: ['Caol and Glenfinnan Parish', 'RC Parish of Caol and Glenfinnan'],
        url: PARISH.url,
        logo: `${PARISH.url}/img/crest.png`,
        telephone: '+441397719281',
        email: PARISH.email,
        sameAs: [PARISH.facebook],
        parentOrganization: DIOCESE,
        member: { '@id': PRIEST_ID },
        subOrganization: Object.values(CHURCHES).map((c) => ({ '@id': churchId(c.slug) })),
      },
      {
        '@type': 'Person',
        '@id': PRIEST_ID,
        name: 'Fr Charles Egbon',
        honorificPrefix: 'Fr',
        honorificSuffix: 'MSP',
        jobTitle: 'Parish Priest',
        worksFor: { '@id': PARISH_ID },
      },
      { '@type': 'WebSite', '@id': WEBSITE_ID, url: PARISH.url, name: PARISH.full, inLanguage: 'en-GB', publisher: { '@id': PARISH_ID } },
      ...Object.values(CHURCHES).map((c) => churchNode(c)),
    ],
  };
}

/** Mass times page: both churches with their weekly services, and the common questions answered. */
export function massTimesGraph(schedule: ScheduleItem[]) {
  const caol = sundayMassTimes(schedule, 'caol');
  const glen = sundayMassTimes(schedule, 'glenfinnan');
  const faq: { q: string; a: string }[] = [];
  if (caol.length) {
    faq.push({
      q: 'What time is Sunday Mass at St John’s, Caol, Fort William?',
      a: `Sunday Mass at St John the Evangelist, St John’s Road, Caol, Fort William PH33 7PR is at ${caol.join(' and ')} every Sunday. Changes for feast days and funerals are shown on ${PARISH.url}/calendar.`,
    });
  }
  if (glen.length) {
    faq.push({
      q: 'What time is Mass at Glenfinnan church?',
      a: `Sunday Mass at St Mary & St Finnan, Glenfinnan PH37 4LT is at ${glen.join(' and ')} every Sunday. Changes are shown on ${PARISH.url}/calendar.`,
    });
  }
  faq.push({
    q: 'How do I contact the Catholic parish of Caol and Glenfinnan?',
    a: `Ring the parish on ${PARISH.phone} or email ${PARISH.email}. For someone who is dying or seriously ill, ring ${PARISH.phone} at any hour. If there is no answer, ring Fr David on 01397 702174 or Fr Joe on 01855 811203.`,
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...Object.values(CHURCHES).map((c) => churchNode(c, schedule)),
      {
        '@type': 'FAQPage',
        '@id': `${PARISH.url}/calendar#faq`,
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}

/** Plain text from article HTML, cut at a word boundary, for descriptions. */
export function plainSummary(html: string | undefined, max = 158): string {
  const text = (html ?? '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;/g, '’')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(' ', max - 1))}…`;
}
