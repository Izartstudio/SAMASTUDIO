import type { KeyboardEvent } from 'react';

export function moveWithinControls(event: KeyboardEvent<HTMLElement>) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const { key, currentTarget } = event;
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(key)) return;

  const controls = Array.from(currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)'))
    .filter(control => control.getClientRects().length > 0 && !control.closest('[hidden], [inert]'));
  const current = controls.indexOf(document.activeElement as HTMLElement);
  if (current < 0) return;

  const direction = key === 'ArrowLeft' || key === 'ArrowUp' ? -1 : 1;
  const next = key === 'Home' ? 0 : key === 'End' ? controls.length - 1 : (current + direction + controls.length) % controls.length;
  event.preventDefault();
  controls[next].focus({ preventScroll: true });
}
