import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function SplitText({ text, className = '', delay = 0 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = el.querySelectorAll('.split-word');
    if (prefersReduced) {
      gsap.set(words, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.05,
          delay,
          ease: 'power3.out',
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [text, delay]);

  return (
    <span ref={containerRef} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span
          key={i}
          className="split-word"
          style={{ display: 'inline-block', marginRight: '0.28em', willChange: 'transform, opacity' }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
