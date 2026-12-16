import { useEffect, useRef, useState } from 'react';

export default function BlurText({ text, className = '', delay = 120 }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <span
      ref={ref}
      className={className}
      style={{
        display: 'inline-block',
        filter: visible ? 'blur(0px)' : 'blur(8px)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'filter 0.7s ease, opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      {text}
    </span>
  );
}
