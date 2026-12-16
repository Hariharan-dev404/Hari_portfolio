export default function GradientText({ children, className = '', style = {} }) {
  return (
    <span
      className={`rb-gradient-text ${className}`}
      style={{
        background: 'linear-gradient(120deg, #dc2626, #ef4444, #991b1b, #dc2626)',
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'rbGradientShift 6s linear infinite',
        display: 'inline-block',
        ...style,
      }}
    >
      {children}
      <style>{`
        @keyframes rbGradientShift {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </span>
  );
}
