'use client';

/* eslint-disable @next/next/no-img-element */
import { moveWithinControls } from '@/lib/keyboard-navigation';
import Link from 'next/link';
import { useSiteSettings } from '@/sanity/settings-provider';
import { useRouter } from 'next/navigation';
import { memo, useEffect, useRef, useState } from 'react';
import type { Destination } from './scroll-story';
import { facadeTargets, sections } from './studio-navigation';
import shared from './studio-home.module.css';
import s from './studio-menu.module.css';

const links = [
  ['work', 'projects'],
  ['expertise', 'expertise'],
  ['studio', 'people'],
] as const;

function StudioMenu({ goTo }: { goTo?: (destination: Destination) => void }) {
  const router = useRouter();
  const { email } = useSiteSettings();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const restoreScroll = useRef<(() => void) | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    restoreScroll.current?.();
  }, []);

  const show = () => {
    const menu = dialog.current;
    if (!menu || menu.open) return;
    menu.showModal();
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = 'hidden';
    restoreScroll.current = () => { html.style.overflow = previous; };
    setOpen(true);
  };

  const release = () => {
    if (restoreScroll.current) {
      restoreScroll.current();
      restoreScroll.current = null;
      trigger.current?.focus({ preventScroll: true });
    }
    setOpen(false);
  };

  const close = (afterClose?: () => void) => {
    const menu = dialog.current;
    if (!menu?.open || closeTimer.current !== null) return;

    const finish = () => {
      closeTimer.current = null;
      menu.close();
      delete menu.dataset.closing;
      release();
      afterClose?.();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    menu.dataset.closing = 'true';
    closeTimer.current = setTimeout(finish, 440);
  };

  const sectionHref = (destination: Destination) => destination === 'projects' ? '/projects' : goTo ? `#${destination}` : `/#${destination}`;
  const navigate = (destination: Destination) => close(() => {
    if (destination === 'projects') router.push('/projects');
    else if (goTo) goTo(destination);
    else router.push(sectionHref(destination));
  });

  return <>
    <header className={`${shared.header} ${shared.facadeHeader} ${s.triggerHeader} ${goTo ? '' : s.journalTrigger}`}>
      <a href={goTo ? "#introduction" : "/"} className={shared.wordmark} aria-label="SAMA studio — introduction" onClick={event => { if (goTo) { event.preventDefault(); goTo('introduction'); } }}><img src="/studio/wordmark.svg" alt="" width="132" height="20" /></a>
      <button ref={trigger} type="button" className={s.trigger} aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={open} aria-controls="studio-full-menu" onClick={show}>+ +</button>
    </header>

    <dialog ref={dialog} id="studio-full-menu" aria-label="Studio menu" className={s.dialog} onClick={event => {
      if (event.target instanceof Element && !event.target.closest('a, button')) close();
    }} onCancel={event => { event.preventDefault(); close(); }} onClose={() => { if (!dialog.current?.open) release(); }}>
      <button type="button" className={s.close} aria-label="Close navigation" onClick={() => close()} />
      <div className={s.identity}>
        <a href={sectionHref('introduction')} aria-label="SAMA studio — introduction" onClick={event => { event.preventDefault(); navigate('introduction'); }}><img src="/studio/wordmark.svg" alt="" width="132" height="20" /></a>
        <span aria-hidden="true">+ +</span>
      </div>
      <nav className={s.links} aria-label="Studio navigation" onKeyDown={moveWithinControls}>
        {links.map(([label, destination]) => <a key={destination} href={sectionHref(destination)} onClick={event => { event.preventDefault(); navigate(destination); }}>{label}<span className="sama-arrow" aria-hidden="true" /></a>)}
        <Link href="/media-and-publications" onNavigate={event => { event.preventDefault(); close(() => router.push('/media-and-publications')); }}>media &amp; publications<span className="sama-arrow" aria-hidden="true" /></Link>
        <Link href="/blogs" onNavigate={event => { event.preventDefault(); close(() => router.push('/blogs')); }}>blogs<span className="sama-arrow" aria-hidden="true" /></Link>
        <a className={s.start} href={`mailto:${email}`} onClick={() => close()}>start a project<span className="sama-arrow" aria-hidden="true" /></a>
      </nav>
      <nav className={s.index} aria-label="Section index" onKeyDown={moveWithinControls}>
        {facadeTargets.map(target => <a key={target} href={sectionHref(target)} onClick={event => { event.preventDefault(); navigate(target); }}>{sections[target]}</a>)}
        <Link href="/media-and-publications" onNavigate={event => { event.preventDefault(); close(() => router.push('/media-and-publications')); }}>media &amp; publications</Link>
        <Link href="/blogs" onNavigate={event => { event.preventDefault(); close(() => router.push('/blogs')); }}>blogs</Link>
      </nav>
    </dialog>
  </>;
}

export default memo(StudioMenu);
