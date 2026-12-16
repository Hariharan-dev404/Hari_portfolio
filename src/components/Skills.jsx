import FadeContent from './reactbits/FadeContent';
import SpotlightCard from './reactbits/SpotlightCard';
import TiltedCard from './reactbits/TiltedCard';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function Skills() {
  return (
    <section
      id="skills"
      className="section"
      style={{
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <FadeContent>
          <span className="section-label">Technical Skills</span>
          <h2 className="section-title">Tools &amp; technologies I work with</h2>
          <p className="section-subtitle">
            Organized honestly by focus area and practical experience—no arbitrary percentage bars.
          </p>
        </FadeContent>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '22px',
          }}
        >
          {SKILL_GROUPS.map((group, idx) => (
            <FadeContent key={group.category} delay={idx * 70}>
              <TiltedCard maxTilt={5} scale={1.015} style={{ height: '100%', borderRadius: 'var(--radius-lg)' }}>
                <SpotlightCard style={{ padding: '26px', height: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '10px',
                    }}
                  >
                    <h3 style={{ fontSize: '1.12rem' }}>{group.category}</h3>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--accent-primary)',
                        background: 'var(--accent-soft)',
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {group.level}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: '0 0 16px 0',
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {group.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {group.items.map((skill) => (
                      <span key={skill} className="badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </TiltedCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
