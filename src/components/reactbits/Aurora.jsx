export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '60%',
          height: '70%',
          background: 'radial-gradient(circle, rgba(79,70,229,0.12) 0%, rgba(252,252,253,0) 70%)',
          filter: 'blur(48px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-10%',
          width: '55%',
          height: '65%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.10) 0%, rgba(252,252,253,0) 70%)',
          filter: 'blur(52px)',
        }}
      />
    </div>
  );
}
