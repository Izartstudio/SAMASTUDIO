/* eslint-disable @next/next/no-img-element */
import { memo } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { footerScene } from './footer-scene';
import type { Destination } from './scroll-story';
import s from './studio-home.module.css';

function StudioFooter({ scroll, goTo, aligned = false }: { scroll: number; goTo: (destination: Destination) => void; aligned?: boolean }) {
  const scene = footerScene(scroll);
  const navigate = (event: MouseEvent<HTMLAnchorElement>, destination: Destination) => { event.preventDefault(); goTo(destination); };
  return <footer className={`${s.footer} ${aligned ? s.footerAligned : ''}`} role="contentinfo" aria-label="SAMA studio footer" aria-hidden={scene.progress === 0} inert={scene.progress < .96} style={{
    clipPath: `inset(${(1 - scene.progress) * 100}% 0 0 0)`,
    '--footer-content-shift': `${scene.contentShift}px`,
    '--footer-wordmark-shift': `${scene.wordmarkShift}px`,
  } as CSSProperties}>
    <div className={s.footerCanvas}>
    <svg className={s.footerGrid} viewBox="0 0 1440 576" preserveAspectRatio="none" aria-hidden="true"><g stroke="white" strokeOpacity=".25" strokeWidth=".7">
      {(aligned ? [288, 576, 864, 1152] : [139, 603, 884, 1278]).map(x => <line key={x} x1={x} x2={x} y1="0" y2="576" />)}
      <line x1="0" x2="1440" y1="198" y2="198" />
    </g></svg>
    <p className={s.footerNote}>considered design for architecture &amp; interiors, from first sketch to final fix on site.</p>
    <nav className={s.footerLinks} aria-label="Footer navigation">
      <a className={s.lineCta} href="#projects" onClick={event => navigate(event, 'projects')}>Work</a>
      <a className={s.lineCta} href="#expertise" onClick={event => navigate(event, 'expertise')}>Expertise</a>
      <a className={s.lineCta} href="#people" onClick={event => navigate(event, 'people')}>Studio</a>
    </nav>
    <address className={s.footerContact}>
      <a className={s.lineCta} href="mailto:hello@sa-ma.in">hello@sa-ma.in</a>
      <a className={s.lineCta} href="tel:+919013783640">+91 90137 83640</a>
      <span>New Delhi</span>
    </address>
    <p className={s.footerCopyright}>© 2026 SAMA STUDIO</p>
    <a className={`${s.footerTop} ${s.lineCta}`} href="#introduction" onClick={event => navigate(event, 'introduction')}>BACK TO TOP ++</a>
    </div>
    <a className={s.footerWordmark} href="#introduction" aria-label="SAMA studio — back to top" onClick={event => navigate(event, 'introduction')}><img src="/studio/footer-wordmark.svg" alt="SAMA studio" width="1440" height="219" /></a>
  </footer>;
}

export default memo(StudioFooter);
