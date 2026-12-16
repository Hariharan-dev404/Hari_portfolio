import { useEffect, useRef, useState } from 'react';

export default function BlobCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const targetRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    setEnabled(true);
    const onMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);

    let rafId;
    const animate = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.18;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.18;
      setPos({ x: currentRef.current.x, y: currentRef.current.y });
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(79,70,229,0.28) 0%, rgba(124,58,237,0.12) 70%, transparent 100%)',
        border: '1px solid rgba(79, 70, 229, 0.35)',
        transform: `translate3d(${pos.x - 14}px, ${pos.y - 14}px, 0)`,
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}
