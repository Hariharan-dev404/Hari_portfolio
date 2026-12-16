import { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export default function DecryptedText({ text, className = '', speed = 38 }) {
  const [display, setDisplay] = useState(text);

  const triggerScramble = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iteration += 0.5;
      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, speed);
  };

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={triggerScramble}
      style={{ cursor: 'default', display: 'inline-block' }}
    >
      {display}
    </span>
  );
}
