/* eslint-disable @next/next/no-img-element */
import { Suspense } from 'react';
import Link from 'next/link';
import StudioMenu from '@/components/studio-home/studio-menu';
import { getSiteSettings } from '@/sanity/content';
import s from './projects.module.css';

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <div className={s.page} data-project-page>
    <div className={s.header}><StudioMenu /></div>
    {children}
    <Suspense fallback={null}><WorkFooter /></Suspense>
  </div>;
}

async function WorkFooter() {
  const settings = await getSiteSettings();
  return <footer className={s.footer}>
    <div className={s.footerGrid}>
      <Link href="/" className={s.identity}><img src="/studio/wordmark.svg" alt="SAMA studio" width="132" height="20" /></Link>
      <div className={s.invitation}>
        <p>{settings.footerQuestion}<br /><a href={`mailto:${settings.email}`}>{settings.footerInvitation}</a></p>
        <small>{settings.footerNote}</small>
      </div>
      <nav className={s.links} aria-label="Footer navigation">
        {[['work', '/projects'], ['expertise', '/#expertise'], ['studio', '/#people']].map(([label, href]) =>
          <Link href={href} key={href}>{label}<span className="sama-arrow" aria-hidden="true" /></Link>
        )}
      </nav>
      <address className={s.contact}>
        <a href={`mailto:${settings.email}`}><span aria-hidden="true">@</span>{settings.email}</a>
        <a href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}><span aria-hidden="true">PH</span>{settings.phone}</a>
        <p>{settings.location}</p>
      </address>
    </div>
    <div className={s.signature}>
      <p>© 2026 SAMA STUDIO</p>
      <img src="/studio/footer-wordmark.svg" alt="" width="1440" height="219" />
    </div>
  </footer>;
}
