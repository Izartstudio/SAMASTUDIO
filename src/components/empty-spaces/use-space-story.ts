import { useCallback, useEffect, useRef, useState } from 'react';
import { duration, stops } from './scene';

export function useSpaceStory() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const metrics = useRef({ top: 0, height: 900 });
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const element = root.current;
    const screen = stage.current;
    if (!element || !screen) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let measureFrame = 0;
    let current = 0;
    let target = 0;
    let last = 0;
    let ready = false;
    const tick = (now: number) => {
      frame = 0;
      const elapsed = last ? Math.min(64, now - last) : 16.67;
      last = now;
      current = motion.matches ? target : current + (target - current) * (1 - Math.exp(-elapsed / 75));
      if (Math.abs(current - target) < .0001) current = target;
      setProgress(current);
      if (current !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const read = () => {
      target = Math.max(0, Math.min(duration, (window.scrollY - metrics.current.top) / metrics.current.height));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const measure = () => {
      measureFrame = 0;
      metrics.current = { top: element.getBoundingClientRect().top + window.scrollY, height: screen.clientHeight };
      if (!ready) { current = Math.max(0, (window.scrollY - metrics.current.top) / metrics.current.height); ready = true; }
      read();
    };
    const resize = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(resize);
    observer.observe(screen);
    resize();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', resize);
    motion.addEventListener('change', read);
    return () => { cancelAnimationFrame(frame); cancelAnimationFrame(measureFrame); observer.disconnect(); window.removeEventListener('scroll', read); window.removeEventListener('resize', resize); motion.removeEventListener('change', read); };
  }, []);
  const goTo = useCallback((index: number) => {
    const { top, height } = metrics.current;
    window.scrollTo({ top: top + height * (stops[index] || 0), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, []);
  return { root, stage, progress, goTo };
}
