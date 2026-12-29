'use client';

/* eslint-disable @next/next/no-img-element */
import { moveWithinControls } from '@/lib/keyboard-navigation';
import Link from 'next/link';
import { memo, type CSSProperties } from 'react';
import { phase, type Destination } from './scroll-story';
import { footerScene, footerTiming, landingFooterMotion } from './footer-scene';
import s from './studio-ending.module.css';

const links = [
  ['work', 'projects'],
  ['expertise', 'expertise'],
  ['studio', 'people'],
] as const;

function StudioEnding({ scroll, goTo }: { scroll: number; goTo?: (destination: Destination) => void }) {
  const greenRise = phase(scroll, 1800, 220);
  const detail = phase(scroll, 1925, 105);
  const { progress } = footerScene(scroll);
  const ending = landingFooterMotion(scroll);
  const wordmarkTravel = phase(scroll, footerTiming.start + 12, footerTiming.complete - footerTiming.start - 12);
  return <div className={`${s.ending} ${goTo ? s.landingEnding : s.embeddedEnding}`} hidden={greenRise === 0} data-footer={progress >= .5} style={{
    '--detail': detail,
    '--green-rise': greenRise,
    '--footer': progress,
    '--green-travel': ending.rise,
    '--desktop-edge': `${ending.desktopEdge}%`,
    '--mobile-edge': `${ending.mobileEdge}%`,
    '--mobile-rule': `${ending.mobileRule}%`,
    '--mobile-prefooter-top': `${ending.mobilePrefooterTop}%`,
    '--mobile-contact-split': `${ending.mobileContactSplit}%`,
    '--desktop-rule': `${ending.desktopRule}%`,
    '--wordmark-travel': wordmarkTravel,
  } as CSSProperties}>
    <div className={s.drawing} aria-hidden="true"><div className={s.diagonal} /></div>
    <h2 className={s.question}>have a site in mind?</h2>
    <section className={s.prefooter} aria-label="Contact" inert={detail < .5 || progress >= .5}>
      <dl className={s.details}>
        <div><dt>Email</dt><dd><a href="mailto:hello@sa-ma.in">hello@sa-ma.in</a></dd></div>
        <div><dt>Phone</dt><dd><a href="tel:+919013783640">+91-90137 83640</a></dd></div>
      </dl>
      <a className={s.action} href="mailto:hello@sa-ma.in">get in touch<span className="sama-arrow" aria-hidden="true" /></a>
    </section>
    <footer className={s.footer} aria-label="SAMA studio footer" inert={progress < .5}>
      <p className={s.invitation}>let’s read it together</p>
      <p className={s.note}>considered design for architecture &amp; interiors, from first sketch to final fix on site.</p>
      <nav className={s.links} aria-label="Footer navigation" onKeyDown={moveWithinControls}>
        {links.map(([label, destination]) => <a key={destination} href={`${goTo ? '' : '/'}#${destination}`} onClick={goTo ? event => { event.preventDefault(); goTo(destination); } : undefined}>{label}<span className="sama-arrow" aria-hidden="true" /></a>)}
        {!goTo && <>
          <Link href="/media-and-publications">media &amp; publications<span className="sama-arrow" aria-hidden="true" /></Link>
          <Link href="/blogs">blogs<span className="sama-arrow" aria-hidden="true" /></Link>
        </>}
      </nav>
      <address className={s.address}>
        <a href="mailto:hello@sa-ma.in"><span aria-hidden="true">@</span>hello@sa-ma.in</a>
        <a href="tel:+919013783640"><span aria-hidden="true">PH</span>+91-90137 83640</a>
      </address>
      <p className={s.location}>new delhi</p>
      <p className={s.copyright}>© 2026 SAMA STUDIO</p>
      <a className={s.wordmark} href={goTo ? "#introduction" : "/"} aria-label={goTo ? "SAMA studio — back to top" : "SAMA studio homepage"} onClick={goTo ? event => { event.preventDefault(); goTo('introduction'); } : undefined}><img src="/studio/wordmark.svg" alt="" width="208" height="31" /></a>
    </footer>
  </div>;
}

export default memo(StudioEnding);
