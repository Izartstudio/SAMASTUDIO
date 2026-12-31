'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import s from './project-story.module.css';

type Opening = {
  href: string;
  curtain: HTMLElement;
  timeout: number;
};

let activeOpening: Opening | undefined;
let lastWorkScroll = 0;
let returningToWork = false;

function clearOpening(opening: Opening) {
  window.clearTimeout(opening.timeout);
  opening.curtain.remove();
  if (activeOpening === opening) activeOpening = undefined;
}

function showCurtain(href: string, className: string) {
  if (activeOpening) clearOpening(activeOpening);
  const curtain = document.createElement('div');
  curtain.className = className;
  curtain.setAttribute('aria-hidden', 'true');
  document.body.append(curtain);

  const opening: Opening = {
    href,
    curtain,
    timeout: window.setTimeout(() => clearOpening(opening), 5000),
  };
  activeOpening = opening;
  return opening;
}

export function ProjectOpeningLink({ href, className, children, showcase = false }: {
  href: string;
  className?: string;
  children: ReactNode;
  showcase?: boolean;
}) {
  const router = useRouter();

  return <Link
    href={href}
    className={className}
    onClick={event => {
      const link = event.currentTarget;
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (window.location.pathname === '/projects') lastWorkScroll = window.scrollY;
      else if (showcase) lastWorkScroll = 0;
      open(link, event);
    }}
  >{children}</Link>;

  function open(link: HTMLElement, event: { preventDefault: () => void }) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !link.animate) return;
    const frame = link.getBoundingClientRect();
    if (!frame.width || !frame.height) return;

    event.preventDefault();
    if (activeOpening?.href === href) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const leftEdge = showcase ? Math.min(frame.left, width / 2) : frame.left;
    const rightEdge = showcase ? width : frame.right;
    const topEdge = showcase ? frame.top - height * .16 : frame.top;
    const inset = `inset(${Math.max(0, topEdge)}px ${Math.max(0, width - rightEdge)}px ${Math.max(0, height - frame.bottom)}px ${Math.max(0, leftEdge)}px)`;

    const opening = showCurtain(href, s.openingCurtain);
    const motion = { duration: 640, easing: 'cubic-bezier(.64,.04,.24,1)', fill: 'both' } as const;
    router.prefetch(href);
    const fromPath = window.location.pathname;
    const expansion = opening.curtain.animate([{ clipPath: inset }, { clipPath: 'inset(0)' }], motion);
    void expansion.finished.then(() => {
      if (activeOpening !== opening) return;
      if (window.location.pathname === fromPath) router.push(href);
      else clearOpening(opening);
    }, () => clearOpening(opening));
  }
}

export function ProjectCloseLink() {
  const router = useRouter();

  return <Link
    className={s.close}
    href="/projects"
    scroll={false}
    aria-label="Close project and return to Work"
    onNavigate={event => {
      returningToWork = true;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate) return;

      event.preventDefault();
      if (activeOpening?.href === '/projects') return;
      const opening = showCurtain('/projects', s.closingCurtain);
      router.prefetch('/projects');
      const fromPath = window.location.pathname;
      const fade = opening.curtain.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 260, easing: 'ease-in-out', fill: 'both',
      });

      void fade.finished.then(() => {
        if (activeOpening !== opening) return;
        if (window.location.pathname === fromPath) router.push('/projects', { scroll: false });
        else {
          returningToWork = false;
          clearOpening(opening);
        }
      }, () => clearOpening(opening));
    }}
  ><span aria-hidden="true" /></Link>;
}

export function WorkArrival() {
  useLayoutEffect(() => {
    if (!returningToWork) return;
    returningToWork = false;
    window.scrollTo({ top: lastWorkScroll, behavior: 'instant' });

    const opening = activeOpening;
    if (!opening || opening.href !== '/projects') return;
    const fade = opening.curtain.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 320, easing: 'ease-out', fill: 'both',
    });
    void fade.finished.then(() => clearOpening(opening), () => clearOpening(opening));
  }, []);

  return null;
}

export function ProjectArrival({ slug }: { slug: string }) {
  const anchor = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const opening = activeOpening;
    if (!opening || opening.href !== `/projects/${slug}`) return;

    const photo = anchor.current?.parentElement?.querySelector<HTMLElement>('[data-project-hero-photo]');
    const image = photo?.querySelector('img');
    if (!photo || !image || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      clearOpening(opening);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    window.clearTimeout(opening.timeout);
    photo.dataset.opening = '';
    const reveal = photo.animate([
      { clipPath: 'inset(0 0 0 100%)' },
      { clipPath: 'inset(0)' },
    ], { duration: 900, easing: 'cubic-bezier(.55,.05,.25,1)', fill: 'both' });
    reveal.pause();

    const run = () => {
      if (activeOpening !== opening || reveal.playState !== 'paused') return;
      reveal.play();
      const dissolve = opening.curtain.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 180, easing: 'ease-out', fill: 'both',
      });
      void dissolve.finished.then(() => clearOpening(opening), () => clearOpening(opening));
    };

    // Keep the expanded card in view until the photo can actually paint.
    const timeout = window.setTimeout(run, 1200);
    void image.decode().catch(() => undefined).then(() => {
      window.clearTimeout(timeout);
      run();
    });

    return () => {
      window.clearTimeout(timeout);
      if (activeOpening === opening) clearOpening(opening);
      reveal.cancel();
      delete photo.dataset.opening;
    };
  }, [slug]);

  return <span ref={anchor} hidden aria-hidden="true" />;
}
