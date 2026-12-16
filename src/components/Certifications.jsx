import { useState } from 'react';
import { Award, Eye, X } from 'lucide-react';
import FadeContent from './reactbits/FadeContent';
import SpotlightCard from './reactbits/SpotlightCard';
import { CERTIFICATES } from '../data/portfolioData';

export default function Certifications() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <FadeContent>
          <span className="section-label">Certifications</span>
          <h2 className="section-title">Verified credentials &amp; internships</h2>
          <p className="section-subtitle">
            Completed internship trainings and LinkedIn Learning certifications. Click any
            certificate to inspect details.
          </p>
        </FadeContent>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '20px',
          }}
        >
          {CERTIFICATES.map((cert, idx) => (
            <FadeContent key={cert.title} delay={idx * 60}>
              <SpotlightCard
                style={{ padding: '24px', height: '100%', cursor: 'pointer' }}
                onClick={() => setSelected(cert)}
              >
                {cert.image && (
                  <div
                    style={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: '1px solid var(--border-subtle)',
                      marginBottom: '16px',
                      background: 'var(--bg-surface)',
                    }}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Award size={16} color="var(--accent-primary)" />
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                    {cert.issuer}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.08rem', marginBottom: '8px' }}>{cert.title}</h3>
                <p style={{ margin: '0 0 14px 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {cert.date}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '14px' }}>
                  {cert.skills.map((s) => (
                    <span key={s} className="badge" style={{ fontSize: '0.75rem' }}>
                      {s}
                    </span>
                  ))}
                </div>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--accent-primary)',
                  }}
                >
                  <Eye size={15} />
                  <span>View Certificate</span>
                </span>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(15, 23, 42, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-xl)',
              maxWidth: '680px',
              width: '100%',
              padding: '28px',
              boxShadow: 'var(--shadow-lg)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              aria-label="Close certificate preview"
              onClick={() => setSelected(null)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '999px',
                padding: '6px',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <h3 style={{ fontSize: '1.3rem', marginBottom: '6px', paddingRight: '36px' }}>
              {selected.title}
            </h3>
            <p style={{ margin: '0 0 16px 0', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              {selected.issuer} • {selected.date}
            </p>

            {selected.image ? (
              <img
                src={selected.image}
                alt={selected.title}
                style={{
                  width: '100%',
                  borderRadius: '12px',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: '16px',
                }}
              />
            ) : (
              <div
                style={{
                  background: '#ffffff',
                  color: '#111827',
                  borderRadius: '8px',
                  padding: '36px 28px',
                  border: '10px solid #a8bdc2',
                  textAlign: 'center',
                  marginBottom: '16px',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
                }}
              >
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0a66c2', marginBottom: '18px' }}>
                  LinkedIn Learning
                </div>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.3rem, 3vw, 1.75rem)',
                    fontWeight: 700,
                    color: '#111827',
                    margin: '0 0 14px 0',
                  }}
                >
                  {selected.title}
                </h4>
                <p style={{ margin: '0 0 4px 0', fontSize: '0.95rem', color: '#374151' }}>
                  Course completed by <strong>Hariharan M</strong>
                </p>
                <p style={{ margin: '0 0 20px 0', fontSize: '0.88rem', color: '#6b7280' }}>
                  {selected.date}
                </p>
                <div style={{ fontSize: '0.8rem', color: '#4b5563', marginBottom: '10px' }}>Top skills covered</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '22px' }}>
                  {selected.skills.map((s) => (
                    <span
                      key={s}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '999px',
                        border: '1px solid #9ca3af',
                        fontSize: '0.78rem',
                        color: '#1f2937',
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                  Shea Hanson, Head of Learning Content Strategy
                </div>
              </div>
            )}

            {selected.credentialId && (
              <p
                style={{
                  margin: 0,
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  wordBreak: 'break-all',
                }}
              >
                <strong>Credential ID:</strong> {selected.credentialId}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
