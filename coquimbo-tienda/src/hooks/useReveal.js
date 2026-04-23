import { useEffect, useRef, useState } from 'react';

/**
 * Fade-in al entrar en viewport (IntersectionObserver).
 * @param {{ once?: boolean, threshold?: number, rootMargin?: string }} [options]
 */
export function useReveal(options = {}) {
  const { once = true, threshold = 0.12, rootMargin = '0px 0px -32px 0px' } = options;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, rootMargin]);

  return [ref, visible];
}
