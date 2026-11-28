import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollExpandProps {
  children: ReactNode;
  className?: string;
}

/**
 * Scroll-triggered reveal that starts at ~92% visual width and slightly below
 * its final position, then smoothly expands to 100% width and fades into place
 * without causing layout shift.
 */
export default function ScrollExpand({
  children,
  className = '',
}: ScrollExpandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-expand ${visible ? 'scroll-expand--visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
