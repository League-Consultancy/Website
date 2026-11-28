import { useRef, type MouseEvent } from 'react';

/**
 * Tracks pointer coordinates relative to the bound section and writes
 * `--mouse-x` and `--mouse-y` CSS custom properties without React re-renders.
 */
export function useMouseGrid<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  const onMouseMove = (event: MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--mouse-x', '-999px');
    el.style.setProperty('--mouse-y', '-999px');
  };

  return { ref, onMouseMove, onMouseLeave };
}
