import { useEffect, useRef } from 'react';

export default function Squares({ squareSize = 44 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let offset = 0;

    const resize = () => {
      if (!canvas.parentElement) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.06)';
      ctx.lineWidth = 1;
      for (let x = (offset % squareSize) - squareSize; x < canvas.width; x += squareSize) {
        for (let y = (offset % squareSize) - squareSize; y < canvas.height; y += squareSize) {
          ctx.strokeRect(x, y, squareSize, squareSize);
        }
      }
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        offset += 0.2;
        rafId = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [squareSize]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
