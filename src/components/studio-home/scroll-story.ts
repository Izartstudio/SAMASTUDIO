import { useCallback, useEffect, useRef, useState } from 'react';
import { dampScroll } from './scroll-motion';

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const phase = (scroll: number, start: number, duration: number) => {
  const t = Math.min(1, Math.max(0, (scroll - start) / duration));
  return t * t * (3 - 2 * t);
};

export type Destination = 'introduction' | 'philosophy' | 'projects' | 'showcase' | 'expertise' | 'people' | 'contact';
export const destinations: Record<Destination, number> = { introduction: 0, philosophy: 224, projects: 348, showcase: 420, expertise: 1080, people: 1745, contact: 2060 };

export function useScrollStory(compactPeople = false) {
  const story = useRef<HTMLElement>(null);
  const metrics = useRef({ top: 0, height: 0 });
  const [scroll, setScroll] = useState(0);
  const [viewport, setViewport] = useState({ left: 0, right: 1440 });

  useEffect(() => {
    const element = story.current;
    if (!element) return;
    const stage = element.querySelector<HTMLElement>('[data-story-stage]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationFrame = 0;
    let measurementFrame = 0;
    let lastTime = 0;
    let current = 0;
    let target = 0;
    let initialized = false;
    let scale = 0;

    const readTarget = () => {
      const raw = (window.scrollY - metrics.current.top) / metrics.current.height * 100;
      const mapped = compactPeople && raw > 1745 ? raw <= 1850 ? 1745 + (raw - 1745) * 3 : raw + 210 : raw;
      return Math.max(0, Math.min(2300, mapped));
    };

    const tick = (now: number) => {
      animationFrame = 0;
      // Time-based damping behaves the same at 60, 90, 120 and 144 Hz.
      const elapsed = lastTime ? Math.min(64, now - lastTime) : 1000 / 60;
      lastTime = now;
      current = dampScroll(current, target, elapsed, motion.matches);
      setScroll(current);
      if (current !== target) animationFrame = requestAnimationFrame(tick);
      else lastTime = 0;
    };
    const schedule = () => {
      if (!animationFrame && !document.hidden) animationFrame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!initialized) return;
      target = readTarget();
      schedule();
    };
    const measure = () => {
      measurementFrame = 0;
      // Measure only on resize, never in the scrolling animation loop. The svh
      // stage is stable when mobile browser toolbars expand or collapse.
      const width = window.innerWidth;
      const height = stage?.clientHeight || window.innerHeight;
      const top = element.getBoundingClientRect().top + window.scrollY;
      const nextScale = Math.min(width / 1440, height / 900);
      const viewportLeft = (1440 - width / nextScale) / 2;
      setViewport(previous => previous.left === viewportLeft ? previous : { left: viewportLeft, right: 1440 - viewportLeft });
      metrics.current = { top, height };
      if (scale !== nextScale) {
        scale = nextScale;
        element.style.setProperty('--board-scale', String(scale));
      }
      target = readTarget();
      if (!initialized) { current = target; initialized = true; }
      schedule();
    };
    const onResize = () => {
      if (!measurementFrame) measurementFrame = requestAnimationFrame(measure);
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        lastTime = 0;
      } else if (initialized) {
        target = readTarget();
        current = target;
        schedule();
      }
    };
    const observer = new ResizeObserver(onResize);
    if (stage) observer.observe(stage);
    onResize();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    motion.addEventListener('change', onScroll);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(animationFrame);
      cancelAnimationFrame(measurementFrame);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      motion.removeEventListener('change', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [compactPeople]);

  const goTo = useCallback((destination: Destination) => {
    if (!story.current) return;
    const { top, height } = metrics.current;
    const logical = destinations[destination];
    const physical = compactPeople && logical > 1745 ? logical <= 2060 ? 1745 + (logical - 1745) / 3 : logical - 210 : logical;
    window.scrollTo({
      top: top + (height || window.innerHeight) * physical / 100,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }, [compactPeople]);
  return { story, scroll, goTo, viewport };
}
