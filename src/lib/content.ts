// Fixed facts and wording for the public pages. Edit here, not in the page files.

export const PARISH = {
  name: 'Caol and Glenfinnan',
  full: 'The Catholic Parish of Caol and Glenfinnan',
  diocese: 'Diocese of Argyll and the Isles',
  priest: 'Fr Charles Egbon, MSP',
  phone: '01397 719281',
  phoneHref: 'tel:+441397719281',
  email: 'caol@rcdai.org.uk',
  charity: 'SC002876',
  url: 'https://www.rccaolglenfinnan.org.uk',
  liturgyToday: 'https://universalis.com/europe.scotland.argyll/today.htm',
  /** Where the website forms are delivered. Empty means visitors are offered their own email instead. */
  formEndpoint: 'https://formspree.io/f/xeaggpvg',
  dioceseDonate: 'https://www.rcdai.org.uk/donate/',
};

/**
 * Shown on the homepage and Mass times page while the parish priest is away.
 * Set `active` to false (or empty the list) when he is back.
 */
export const AWAY = {
  active: true,
  /** First day back (Europe/London). From this day the notice hides itself. Empty string = no end date. */
  until: '2026-11-26',
  message: 'Fr Charles is not available at present and returns on Thursday 26 November. For urgent pastoral matters, please contact one of these priests.',
  contacts: [
    { name: 'Fr David', phone: '01397 702174', href: 'tel:+441397702174' },
    { name: 'Fr Joe', phone: '01855 811203', href: 'tel:+441855811203' },
    { name: 'Fr Danny', phone: '01397 712238', href: 'tel:+441397712238' },
  ],
};

/** Online giving through the diocese (MyGivingHub). Each church has its own account; the reference picks it. */
const GIVE_BASE = 'https://www.mygivinghub.com/detailed/donate?encoded=1&encoded_params=eyJpdiI6IjhZZlpRbTJyRThwWTAraktZU0hWR1E9PSIsInZhbHVlIjoiYXd3L00rZHZZTS9XZU9WTlVoSFArMFh1T1dKbU91blBmUytyYkxPbHJLeXROOSs2QWRzQ3prSHBJZEhwTWIzcWFMbDk3azdZdHM3SHR4dmJvdzdwZWhGZ0phNGlzVGliMVR5MGo2c2VzWldOV1dXZlZ2YUN0dklDR0tYM0VXSjRjSmViWTNYbkhaSWdxVEZ0MmpJbmo2RSt5cTRyL1dlN2xVMW9EV0NTeDkwMk5UUFJUNVdxdUM3UGdsZjM5RGUzdmpvRjVNdGpEMVFaZ2NDYXNsZllmcVZGY1JTSmlRK2FkV1lNalBqKytSQWJDR21aaVVZeXFtQlZuYnNuZ1NrZS9BcGJtZDlVZk9nRWFMTWRmVDNrdFFTQU9pcU50T0pLMDljVEp3ZmRHUGNtdXRRNlhwY3g4SDF5aGVRSzN1aENHTU9YclZUZXpCVkJheDRvK3o1SDhLUGovR01taXQ3SDRYWmdUL3VEMzNHVmNhZFpLS1BFak1vamMyZG1yc25obFRxbDNxa1ZvZjFRQm96T1MyNFA2ZWVLVFVwU0QzMVVXMFdlaXBsQ2ZIM1pYdVBYM0RlT1IvUEpYWXRWOGd2SCIsIm1hYyI6IjllZWMwYzM0NDFjZDA1N2FkNTMxMWNlM2Q5N2UyMDQ3ZDE4ZDg4M2YyZmQ2OWExODczMTBkMzhiMTczMjg0ZTEiLCJ0YWciOiIifQ%3D%3D&reference=';

export const CHURCHES = {
  caol: {
    id: 'caol',
    slug: '/caol',
    name: 'St John the Evangelist',
    short: 'St John’s',
    place: 'Caol, Fort William',
    setting: 'Beneath Ben Nevis',
    address: ['St John’s Road', 'Caol', 'Fort William', 'PH33 7PR'],
    email: 'caol@rcdai.org.uk',
    map: 'https://www.google.com/maps/search/?api=1&query=Saint+John+the+Evangelist+R.C.+Church+Caol+Fort+William',
    give: `${GIVE_BASE}CAOL`,
    giveText:
      'Built in 1970, St John’s stands among the homes of Caol, where most of our parish lives, and local families gather here for Mass every week. The building and its heating now need ongoing repair, so the gifts of parishioners and friends are what keep this busy church warm and its doors open.',
    lat: 56.8369,
    lng: -5.1005,
    hero: '/img/caol-exterior.jpg',
    inside: '/img/caol-interior.jpg',
    gallery: [
      { src: '/img/caol-interior.jpg', alt: 'The folded timber ceiling above the nave of St John’s' },
      { src: '/img/caol-altar.jpg', alt: 'Candles lit around the altar at St John’s' },
      { src: '/img/caol-nave.jpg', alt: 'Looking down the nave of St John’s towards the sanctuary' },
      { src: '/img/caol-cross.jpg', alt: 'The Lenten cross at St John’s' },
      { src: '/img/caol-snow-blue-hour.jpg', alt: 'St John’s, Caol, in snow at first light' },
      { src: '/img/ben-nevis-snow-spring-gorse.jpg', alt: 'Ben Nevis with snow on its summit above spring gorse' },
      { src: '/img/ben-nevis-fort-william-loch.jpg', alt: 'Ben Nevis over the loch, with Fort William at its foot' },
    ],
    summary:
      'A family church among the houses of Caol, where most of the parish lives and works. Built in 1970, with a wide star of a ceiling that gathers everyone round the altar.',
    story: [
      'St John’s was built in 1970 for the growing Catholic community of Caol, the village that grew up on the shore of Loch Linnhe at the foot of Ben Nevis. It has been a spiritual home to families here ever since.',
      'The church is modern and full of light. Its folded ceiling rises over the nave like a tent, and the pews fan out so that nobody sits far from the altar. Weekday Mass, confessions and adoration all take place here, and the priest lives next door.',
      'Visitors are welcomed as friends. If you are in Fort William for the hills or the Caledonian Canal, we are ten minutes from the town centre.',
    ],
    visiting: [
      'Free parking beside the church.',
      'Level access from the car park into the church.',
      'Buses from Fort William town centre stop in Caol, a short walk away.',
    ],
  },
  glenfinnan: {
    id: 'glenfinnan',
    slug: '/glenfinnan',
    name: 'St Mary & St Finnan',
    short: 'St Mary & St Finnan',
    place: 'Glenfinnan',
    setting: 'Above Loch Shiel',
    address: ['Glenfinnan', 'Inverness-shire', 'PH37 4LT'],
    email: 'glenfinnan@rcdai.org.uk',
    map: 'https://www.google.com/maps/search/?api=1&query=Saint+Mary+and+Saint+Finnan+Church+Glenfinnan',
    give: `${GIVE_BASE}GLNFN`,
    giveText:
      'Completed in 1873, this old stone church costs a great deal to heat, light and keep open, and the building itself needs constant care. The Sunday collection is often only £40 or £70, so the gifts of visitors and friends are what keep its doors open.',
    lat: 56.8714,
    lng: -5.4441,
    hero: '/img/glenfinnan-exterior.jpg',
    inside: '/img/glenfinnan-interior.jpg',
    gallery: [
      { src: '/img/glenfinnan-interior.jpg', alt: 'Gothic arches and the rose window inside St Mary & St Finnan' },
      { src: '/img/glenfinnan-nave.jpg', alt: 'The tartan aisle carpet leading to the altar at Glenfinnan' },
      { src: '/img/glenfinnan-lady-chapel.jpg', alt: 'The Lady chapel at St Mary & St Finnan' },
      { src: '/img/glenfinnan-stations.jpg', alt: 'A Station of the Cross and the Sacred Heart statue at Glenfinnan' },
      { src: '/img/glenfinnan-autumn.jpg', alt: 'St Mary & St Finnan in autumn, with the hills of Loch Shiel behind' },
      { src: '/img/glenfinnan-church-blue-sky.jpg', alt: 'St Mary & St Finnan under a bright sky, with Loch Shiel behind' },
      { src: '/img/glenfinnan-church-snow.jpg', alt: 'St Mary & St Finnan in winter snow' },
      { src: '/img/glenfinnan-stag.jpg', alt: 'A red deer stag at Glenfinnan' },
      { src: '/img/glenfinnan-church-summer-sunday.jpg', alt: 'St Mary & St Finnan on a bright summer Sunday, seen from the path after Mass' },
      { src: '/img/glenfinnan-sanctuary-rose-window.jpg', alt: 'The altar and coloured rose window in the sanctuary of St Mary & St Finnan' },
    ],
    summary:
      'A Gothic church on the hillside above Loch Shiel, designed by Edward Welby Pugin and completed in 1873. Pilgrims and travellers from all over the world step inside every day.',
    story: [
      'St Mary & St Finnan stands on a rise above Loch Shiel, with the mountains of Moidart and Ardgour behind it. It was designed by Edward Welby Pugin and completed in 1873, and it is counted among the loveliest churches in Scotland.',
      'Inside there are stone arches, a rose window and an aisle laid with tartan. People who came to see the viaduct or the monument often find themselves sitting here in silence for longer than they planned.',
      'Mass is celebrated here every Sunday afternoon. Couples come from far and wide to be married in this church, and it is a place of baptisms and funerals for the families of the glen.',
    ],
    visiting: [
      'The church is on the A830 Road to the Isles, about 17 miles west of Fort William.',
      'A short, fairly steep drive leads up from the road. Parking at the church is limited.',
      'Glenfinnan railway station on the West Highland Line is about a ten minute walk.',
    ],
  },
} as const;

export type Church = (typeof CHURCHES)[keyof typeof CHURCHES];

export const NAV = [
  { href: '/calendar', label: 'Mass times' },
  { href: '/about', label: 'Our parish' },
  { href: '/sacraments', label: 'Sacraments' },
  { href: '/weddings', label: 'Weddings' },
  { href: '/news', label: 'News' },
  { href: '/homilies', label: 'Homilies' },
  { href: '/newsletters', label: 'Newsletter' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export const SACRAMENTS = [
  {
    id: 'baptism',
    title: 'Baptism',
    image: '/img/glenfinnan-lady-chapel.jpg',
    intro: 'Baptism is the doorway into the life of Christ and the family of the Church.',
    body: [
      'We are delighted to baptise the children of families who live in the parish or have a connection with it. Please get in touch with the parish priest before you set a date or book a venue, so that we can meet you and help you prepare.',
      'Adults who would like to be baptised are just as welcome. The usual path is the RCIA, described further down this page.',
    ],
    steps: ['Contact the parish to introduce yourselves.', 'Meet the priest for a short preparation.', 'Choose godparents. At least one must be a confirmed, practising Catholic.', 'Agree a date, usually during or after Sunday Mass.'],
  },
  {
    id: 'confession',
    title: 'Confession',
    image: '/img/caol-cross.jpg',
    intro: 'The sacrament of Reconciliation, where Christ forgives and we begin again.',
    body: [
      'Confession is offered each week at both churches. The current times are on the Mass times page, and you can always ask for another time that suits you.',
      'If it has been years, or you have forgotten what to say, do not worry. Tell the priest, and he will help you through it.',
    ],
    steps: [],
  },
  {
    id: 'communion-confirmation',
    title: 'First Holy Communion and Confirmation',
    image: '/img/caol-altar.jpg',
    intro: 'Children are prepared for these sacraments in the parish, together with their families and school.',
    body: [
      'If your child is of an age to receive First Reconciliation, First Holy Communion or Confirmation, please let the parish know early in the school year so that they can join the preparation.',
      'Adults who were never confirmed can be prepared at any time. Speak to the parish priest.',
    ],
    steps: [],
  },
  {
    id: 'marriage',
    title: 'Marriage',
    image: '/img/glenfinnan-nave.jpg',
    intro: 'Couples marry in both our churches, and many travel a long way to be married at Glenfinnan.',
    body: [
      'Congratulations on your engagement. Please contact the parish priest as early as you can, and before you confirm a date with anyone else. A Catholic wedding needs time for preparation and paperwork, especially if you live outside the parish or one of you is not Catholic.',
      'There are two sides to the paperwork. The Church asks for a marriage preparation course and a set of documents gathered with the help of your own parish priest. Scottish civil law asks each of you to send a Marriage Notice form (M10) to the registrar, no earlier than three months and no later than 29 days before the wedding.',
      'If neither of you is Catholic, at least one of you is a Christian, and you would love a blessing in this place, write to us as well. We will gladly talk through what is possible. Ceremonies in the church and on its grounds are kept for Christian worship, and photographs on the grounds are welcome.',
    ],
    steps: ['Write to the parish with your names, where you live and the date you hope for.', 'The parish priest confirms whether the church is free and what your situation requires.', 'Complete marriage preparation and the Church papers through your home parish.', 'Send your M10 forms to the registrar within the legal window.', 'Bring the Marriage Schedule from the registrar on the day.'],
  },
  {
    id: 'anointing',
    title: 'Anointing of the Sick',
    image: '/img/glenfinnan-stations.jpg',
    intro: 'For anyone who is seriously ill, facing an operation, or growing frail with age.',
    body: [
      'Please do not wait until the last moment. Ring the parish and the priest will come to the house, the Belford Hospital or a care home. If he cannot be reached, please ring Fr David on 01397 702174 or Fr Joe on 01855 811203.',
      'If you know someone who is housebound and would like Holy Communion brought to them, let us know and we will arrange regular visits.',
    ],
    steps: [],
  },
  {
    id: 'funerals',
    title: 'Funerals',
    image: '/img/glenfinnan-prayer.jpg',
    intro: 'When someone you love has died, the parish is here to pray with you and to walk with you.',
    body: [
      'Please contact the parish priest as soon as you are able, at any hour for someone who is dying. If he cannot be reached, please ring Fr David on 01397 702174 or Fr Joe on 01855 811203. Your funeral director will also be in touch with us, and together we will agree the day and time.',
      'We will help you choose readings and hymns for the Funeral Mass or service, and the parish will remember your loved one at Mass.',
    ],
    steps: [],
  },
  {
    id: 'becoming-catholic',
    title: 'Becoming Catholic',
    image: '/img/glenfinnan-church-summer-sunday.jpg',
    intro: 'The RCIA is a gentle, unhurried way of finding out what Catholics believe and why.',
    body: [
      'The Rite of Christian Initiation of Adults is for anyone who is curious about the faith, whether you were never baptised, were baptised in another Christian tradition, or were baptised Catholic and never went further.',
      'There is no pressure and no commitment in coming along. Parishioners who want to understand their faith more deeply are welcome too. Contact the parish for the date of the next session.',
    ],
    steps: [],
  },
];

export const RIBBON = [
  { src: '/img/glenfinnan-exterior.jpg', alt: 'St Mary & St Finnan above Loch Shiel' },
  { src: '/img/caol-interior.jpg', alt: 'Inside St John’s, Caol' },
  { src: '/img/glenfinnan-church-snow.jpg', alt: 'St Mary & St Finnan in winter snow' },
  { src: '/img/glenfinnan-interior.jpg', alt: 'The rose window at Glenfinnan' },
  { src: '/img/caol-altar.jpg', alt: 'The altar at St John’s lit with candles' },
  { src: '/img/glenfinnan-stag.jpg', alt: 'A red deer stag at Glenfinnan' },
  { src: '/img/caol-snow-blue-hour.jpg', alt: 'St John’s, Caol, in snow at first light' },
  { src: '/img/glenfinnan-nave.jpg', alt: 'The tartan aisle at Glenfinnan' },
];

/**
 * Where the subject sits in each photograph, as "across% down%".
 * Frames that crop a photo (the arches especially) keep this point in view.
 */
export const FOCUS: Record<string, string> = {
  '/img/caol-exterior.jpg': '57% 50%', // cross centred under the arch tip
  '/img/caol-interior.jpg': '53% 50%',
  '/img/caol-nave.jpg': '53% 50%',
  '/img/caol-altar.jpg': '50% 50%',
  '/img/caol-cross.jpg': '55% 40%',
  '/img/glenfinnan-exterior.jpg': '39% 50%',
  '/img/glenfinnan-autumn.jpg': '61% 50%',
  '/img/glenfinnan-interior.jpg': '50% 50%',
  '/img/glenfinnan-nave.jpg': '42% 50%',
  '/img/weddings/glenfinnan-church-wedding-aisle-rose-window.jpg': '50% 85%', // rose window under the arch tip, aisle below
  '/img/weddings/glenfinnan-church-wedding-sanctuary-rose-window.jpg': '51% 92%', // rose window under the arch tip, the couple's chairs below
  '/img/glenfinnan-prayer.jpg': '42% 50%',
  '/img/glenfinnan-church-loch-shiel.jpg': '60% 50%', // church on the right, loch on the left
  '/img/loch-linnhe-corran.jpg': '53% 50%', // snowy peak centred
  '/img/glenfinnan-church-snow.jpg': '36% 50%',
  '/img/glenfinnan-church-blue-sky.jpg': '70% 50%',
  '/img/caol-snow-blue-hour.jpg': '62% 50%',
  '/img/caol-snow-christmas-warm.jpg': '62% 50%',
  '/img/glenfinnan-church-christmas-eve-snow.jpg': '55% 60%', // church sits right of centre, a little low
  '/img/st-johns-caol-sanctuary-advent.jpg': '50% 50%',
  '/img/glenfinnan-stag.jpg': '54% 50%',
  '/img/loch-shiel-hills.jpg': '82% 50%', // keeps the water of Loch Shiel in the tall arch crop
  '/img/glenfinnan-lady-chapel.jpg': '50% 66%',
  '/img/glenfinnan-stations.jpg': '50% 45%',
  '/img/fr-charles.jpg': '62% 50%',
  '/img/weddings/glenfinnan-church-wedding-bride-groom-altar.jpg': '60% 50%',
  '/img/weddings/glenfinnan-church-wedding-signing-register.jpg': '48% 55%',
  '/img/loch.jpg': '44% 50%',
  '/img/ben-nevis-snow-spring-gorse.jpg': '33% 50%', // snowy summit kept in the tall crops
  '/img/ben-nevis-fort-william-loch.jpg': '22% 50%', // Ben Nevis sits far left
  '/img/glenfinnan-church-summer-sunday.jpg': '54% 50%', // church centred
  '/img/glenfinnan-sanctuary-rose-window.jpg': '50% 40%', // rose window and altar
};

export const focus = (src: string) => ({ objectPosition: FOCUS[src] ?? '50% 50%' });

/**
 * Seasonal photo of St John's sanctuary dressed for Advent (taken 5 Dec 2026).
 * Shown from the First Sunday of Advent to Christmas Eve, then the usual photo returns by itself.
 */
export const ADVENT_PHOTO = { src: '/img/st-johns-caol-sanctuary-advent.jpg', alt: 'The sanctuary of St John’s, Caol, dressed in purple for Advent' };
export function isAdvent(now = new Date()): boolean {
  const london = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/London' }));
  const y = london.getFullYear();
  const christmas = new Date(y, 11, 25);
  const firstSunday = new Date(y, 11, 25 - (christmas.getDay() || 7) - 21);
  return london >= firstSunday && london < christmas;
}

/** Christmas pictures for the homepage pair, 1 December to 6 January. The Glenfinnan one is an illustration, not a photograph. */
export const CHRISTMAS_HERO: Record<string, { src: string; alt: string }> = {
  caol: { src: '/img/caol-snow-christmas-warm.jpg', alt: 'St John’s, Caol, in snow' },
  glenfinnan: { src: '/img/glenfinnan-church-christmas-eve-snow.jpg', alt: 'An illustration of St Mary & St Finnan, Glenfinnan, on a snowy Christmas Eve, its windows and door lit' },
};

export function isChristmasSeason(now = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', month: 'numeric', day: 'numeric' }).formatToParts(now);
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  const day = Number(parts.find((p) => p.type === 'day')?.value);
  return month === 12 || (month === 1 && day <= 6);
}
