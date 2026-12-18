import { memo } from 'react';
import type { CSSProperties } from 'react';
import { contactScene, contactShape, contactTiming } from './contact-scene';
import s from './studio-home.module.css';

function Contact({ scroll, gridAligned = false }: { scroll: number; gridAligned?: boolean }) {
  const scene = contactScene(scroll);
  const visible = scroll > contactTiming.block;
  return <section className={`${s.contact} ${gridAligned ? s.contactAligned : ''}`} aria-label="Contact" aria-hidden={!visible} inert={!visible} style={{ '--contact-grid': scene.grid } as CSSProperties}>
    <svg className={s.contactBlock} viewBox="0 0 675 525" preserveAspectRatio="none" aria-hidden="true" style={{ clipPath: `inset(${(1 - scene.block) * 100}% ${(1 - scene.block) * 100}% 0 0)` }}>{gridAligned ? <><path className={s.contactDesktopPath} d="M0 0H450L675 525H450V350H225V525H0Z" /><path className={s.contactMobilePath} d="M0 0H337.5L675 525H337.5V350H0Z" /></> : <path d={contactShape} />}</svg>
    <p className={s.contactLabel} style={{ opacity: scene.label }}>CONTACT +</p>
    <h2 className={s.contactTitle}>{['have a site in mind?', "let’s read it together."].map((line, index) => <span key={line}><span style={{ transform: `translateY(${(1 - scene.title[index]) * 110}%)` }}>{line}</span></span>)}</h2>
    <dl className={s.contactDetails} style={{ opacity: scene.details, transform: `translateY(${12 * (1 - scene.details)}px)` }} inert={scene.details < 1}>
      <div><dt>EMAIL</dt><dd><a className={s.lineCta} href="mailto:hello@sa-ma.in">hello@sa-ma.in</a></dd></div>
      <div><dt>PHONE</dt><dd><a className={s.lineCta} href="tel:+919013783640">+91 90137 83640</a></dd></div>
    </dl>
    <a className={`${s.contactAction} ${s.lineCta}`} href="mailto:hello@sa-ma.in" style={{ opacity: scene.action, transform: `translateY(${12 * (1 - scene.action)}px)` }} inert={scene.action < 1}>get in touch <sup>++</sup></a>
  </section>;
}

export default memo(Contact);
