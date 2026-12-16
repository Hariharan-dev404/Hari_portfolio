import { Code2, Layout, Sparkles } from 'lucide-react';
import FadeContent from './reactbits/FadeContent';
import Squares from './reactbits/Squares';
import SpotlightCard from './reactbits/SpotlightCard';

const PILLARS = [
  {
    icon: Code2,
    title: 'Frontend Engineering',
    text: 'Building clean, responsive React & Vite interfaces with reusable components and accessible semantics.',
  },
  {
    icon: Layout,
    title: 'UI/UX & WordPress',
    text: 'Designing intuitive user flows in Figma and delivering responsive business sites with WordPress & Elementor.',
  },
  {
    icon: Sparkles,
    title: 'Practical Full-Stack',
    text: 'Connecting frontends to MySQL, Django, and Spring Boot APIs through academic and internship projects.',
  },
];

export default function About() {
  return (
    <section id="about" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <Squares squareSize={48} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <FadeContent>
          <span className="section-label">01 // About Me</span>
          <div style={{ position: 'relative' }}>
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-28px',
                right: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(4rem, 11vw, 8.5rem)',
                fontWeight: 700,
                color: 'rgba(220, 20, 60, 0.06)',
                letterSpacing: '-0.04em',
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              CRAFT
            </span>
            <h2 className="section-title">
              Crafting <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent-primary)' }}>user-first</span> digital experiences
            </h2>
          </div>
          <p className="section-subtitle">
            I&apos;m a B.Tech Information Technology student at P.S.R. Engineering College (2023–2027)
            passionate about frontend development, UI/UX design, and building practical web applications
            that solve real-world problems.
          </p>
        </FadeContent>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '22px',
          }}
        >
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeContent key={item.title} delay={idx * 90}>
                <SpotlightCard style={{ padding: '28px', height: '100%' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '18px',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '10px' }}>{item.title}</h3>
                  <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                    {item.text}
                  </p>
                </SpotlightCard>
              </FadeContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
