import { useEffect, useState } from 'react';
import GhostFibers from './reactbits/GhostFibers';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(false);
      return;
    }
    const fadeTimer = setTimeout(() => setFading(true), 9500);
    const hideTimer = setTimeout(() => setVisible(false), 10000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      onClick={() => {
        setFading(true);
        setTimeout(() => setVisible(false), 350);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#090609',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.5s ease',
        cursor: 'pointer',
      }}
    >
      <div style={{ position: 'absolute', inset: 0 }}>
        <GhostFibers
          glowColor="#DC143C"
          lineColor="#FF1744"
          secondaryColor="#8B0000"
          layers={3}
          twist={1.2}
          threads={64}
          fiberStyle="dots"
          depthOfField={0.85}
          hoverEffect="focus"
          intro
          mouseInteraction
          lightMode={false}
        />
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          pointerEvents: 'none',
          padding: '24px 32px',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: '#C9BFC3',
            marginBottom: '10px',
          }}
        >
          Portfolio Experience
        </div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(1.8rem, 4vw, 2.75rem)',
            letterSpacing: '0.12em',
            color: '#FFFFFF',
            marginBottom: '20px',
          }}
        >
          HARI<span style={{ color: '#DC143C' }}>HARAN</span>
        </div>

        {/* Visual crimson progress indicator */}
        <div
          style={{
            width: '220px',
            height: '2px',
            background: 'rgba(255, 255, 255, 0.12)',
            borderRadius: '999px',
            overflow: 'hidden',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #8B0000, #DC143C, #FF1744)',
              animation: 'crimsonLoadBar 9.5s linear forwards',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes crimsonLoadBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
