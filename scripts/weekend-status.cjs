// Is this Sunday's newsletter and homily on the website? Prints JSON.
// Usage: node scripts/weekend-status.cjs [YYYY-MM-DD of the Sunday]
const admin = require('firebase-admin');
const path = require('path');
admin.initializeApp({ credential: admin.credential.cert(require(path.join(__dirname, '..', '.serviceAccountKey.json'))) });
const londonToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date());
const nextSunday = (d) => { const t = new Date(`${d}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + ((7 - t.getUTCDay()) % 7)); return t.toISOString().slice(0, 10); };
(async () => {
  const sunday = process.argv[2] || nextSunday(londonToday());
  const db = admin.firestore();
  const nl = await db.collection('newsletters').doc(`newsletter-${sunday}`).get();
  const when = admin.firestore.Timestamp.fromDate(new Date(`${sunday}T12:00:00Z`));
  const hs = await db.collection('news').where('createdAt', '==', when).get();
  const homily = hs.docs.map((d) => d.data()).find((d) => d.type === 'homily' && d.status === 'published');
  const label = new Date(`${sunday}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  console.log(JSON.stringify({ sunday, label, newsletter: nl.exists, homily: Boolean(homily), homilySlug: homily ? homily.slug : null }));
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
