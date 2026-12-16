import { GraduationCap } from 'lucide-react';
import FadeContent from './reactbits/FadeContent';
import SpotlightCard from './reactbits/SpotlightCard';
import { PROFILE } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="section"
      style={{
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <FadeContent>
          <span className="section-label">04 // Education</span>
          <h2 className="section-title">Academic Timeline</h2>
        </FadeContent>

        <FadeContent delay={80}>
          <SpotlightCard style={{ padding: '28px', maxWidth: '720px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '18px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={24} />
              </div>
              <div>
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                  }}
                >
                  {PROFILE.period}
                </span>
                <h3 style={{ fontSize: '1.3rem', margin: '4px 0 6px' }}>{PROFILE.degree}</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontWeight: 500 }}>
                  {PROFILE.college}
                </p>
              </div>
            </div>
          </SpotlightCard>
        </FadeContent>
      </div>
    </section>
  );
}
