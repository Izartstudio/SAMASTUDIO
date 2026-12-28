import { useEffect, useState } from 'react';

type Entrance = 'pending' | 'playing' | 'complete';

export function useEntrance(minimumDuration = 1050, imageSource = '/studio/hero.jpg') {
  const [entrance, setEntrance] = useState<Entrance>('pending');
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cancelled = false;
    let finished = false;
    let frame = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const complete = () => {
      if (cancelled || finished) return;
      finished = true;
      setEntrance('complete');
    };
    const onKey = (event: KeyboardEvent) => {
      if (['Tab', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) complete();
    };
    const onScroll = () => { if (window.scrollY > 4) complete(); };
    const onMotion = () => { if (motion.matches) complete(); };
    const onVisibility = () => { if (document.hidden) complete(); };

    if (motion.matches || window.scrollY > 4) {
      frame = requestAnimationFrame(complete);
    } else {
      const image = new window.Image();
      image.src = imageSource;
      const assets = Promise.allSettled([document.fonts.ready, image.decode()]);
      const bounded = new Promise(resolve => timers.push(setTimeout(resolve, 1600)));
      const drawing = new Promise(resolve => timers.push(setTimeout(resolve, minimumDuration)));
      void Promise.all([Promise.race([assets, bounded]), drawing]).then(() => {
        if (cancelled || finished) return;
        frame = requestAnimationFrame(() => {
          if (cancelled || finished) return;
          setEntrance('playing');
          timers.push(setTimeout(complete, 2350));
        });
      });
    }
    window.addEventListener('wheel', complete, { passive: true });
    window.addEventListener('touchstart', complete, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotion);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener('wheel', complete);
      window.removeEventListener('touchstart', complete);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotion);
    };
  }, [minimumDuration, imageSource]);
  return entrance;
}
