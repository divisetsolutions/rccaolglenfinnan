'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CHURCHES, PARISH } from '@/lib/content';

const links = [
  { href: '/calendar', label: 'Mass times' },
  { href: '/sacraments', label: 'Sacraments' },
  { href: '/prayer-requests', label: 'Ask for prayers' },
  { href: '/donations', label: 'Give to the parish' },
  { href: '/what-remains', label: 'What Remains, a book' },
  { href: '/safeguarding', label: 'Safeguarding' },
  { href: '/privacy', label: 'Your privacy' },
  { href: '/contact', label: 'Contact us' },
];

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-loch-deep text-mist">
      <div className="tartan" aria-hidden />
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr_0.9fr]">
        <div>
          <Image src="/img/crest.png" alt="Parish crest" width={84} height={84} className="rounded-full" />
          <p className="mt-5 font-display text-[1.7rem] leading-tight">Two churches, one parish family.</p>
          <p className="mt-3 text-mist/70">{PARISH.diocese}</p>
          <p className="mt-5">
            <a
              href={PARISH.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 font-bold text-gorse hover:underline"
            >
              <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
              </svg>
              Follow us on Facebook
            </a>
          </p>
        </div>

        {Object.values(CHURCHES).map((c) => (
          <address key={c.id} className="not-italic">
            <p className="font-display text-[1.35rem]">{c.name}</p>
            <p className="mt-1 text-gorse">{c.setting}</p>
            <p className="mt-4 text-mist/80">
              {c.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-3">
              <a className="underline decoration-mist/40 underline-offset-4 hover:decoration-gorse" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
            {c.id === 'caol' && (
              <p className="mt-1">
                <a className="underline decoration-mist/40 underline-offset-4 hover:decoration-gorse" href={PARISH.phoneHref}>
                  {PARISH.phone}
                </a>
              </p>
            )}
            <p className="mt-3">
              <Link className="font-bold text-gorse hover:underline" href={c.slug}>
                Visit {c.short}
              </Link>
            </p>
          </address>
        ))}

        <nav aria-label="Footer">
          <ul className="space-y-2.5">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-mist/85 hover:text-gorse">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://www.rcdai.org.uk" target="_blank" rel="noopener noreferrer" className="text-mist/85 hover:text-gorse">
                Diocese website
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-mist/15">
        <div className="wrap flex flex-col gap-2 py-6 text-[0.9rem] text-mist/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Parish of Caol and Glenfinnan. A parish of the Roman Catholic Diocese of Argyll and the Isles, Scottish
            charity {PARISH.charity}.
          </p>
          <p>
            Website by{' '}
            <a href="https://divisetsolutions.com/" target="_blank" rel="noopener noreferrer" className="hover:text-gorse">
              Diviset Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
