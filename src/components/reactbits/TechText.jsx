import { useEffect, useRef } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export default function TechText({ text = 'Hariharan M.', className = '', style = {} }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const onEnter = () => {
      let step = 0;
      cancelAnimationFrame(frame);
      const tick = () => {
        el.textContent = text
          .split('')
          .map((ch, i) => (ch === ' ' || i < step ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join('');
        step += 0.45;
        if (step < text.length) {
          frame = requestAnimationFrame(tick);
        } else {
          el.textContent = text;
        }
      };
      frame = requestAnimationFrame(tick);
    };

    el.addEventListener('mouseenter', onEnter);
    return () => {
      el.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(frame);
    };
  }, [text]);

  return (
    <span ref={ref} className={className} style={{ display: 'inline-block', ...style }}>
      {text}
    </span>
  );
}
