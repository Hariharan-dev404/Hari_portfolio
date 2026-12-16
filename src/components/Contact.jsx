import { useState } from 'react';
import { Code2, Globe, Mail, Phone, Send, CheckCircle2 } from 'lucide-react';
import FadeContent from './reactbits/FadeContent';
import SpotlightCard from './reactbits/SpotlightCard';
import Magnet from './reactbits/Magnet';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="section"
      style={{
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      <div className="container">
        <FadeContent>
          <span className="section-label">06 // Contact</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}>
            Let&apos;s build something <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--accent-primary)' }}>memorable</span>.
          </h2>
          <p className="section-subtitle">
            Open to frontend development internships, UI/UX collaborations, and entry-level
            opportunities.
          </p>
        </FadeContent>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '28px',
          }}
        >
          <FadeContent>
            <SpotlightCard style={{ padding: '28px', height: '100%' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '18px' }}>Direct Contact</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}
                >
                  <Mail size={18} color="var(--accent-primary)" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}
                >
                  <Phone size={18} color="var(--accent-primary)" />
                  <span>{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}
                >
                  <Globe size={18} color="var(--accent-primary)" />
                  <span>linkedin.com/in/hariharan505</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}
                >
                  <Code2 size={18} color="var(--accent-primary)" />
                  <span>github.com/Hariharan-dev404</span>
                </a>
              </div>
            </SpotlightCard>
          </FadeContent>

          <FadeContent delay={90}>
            <SpotlightCard style={{ padding: '28px' }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '24px 0' }}>
                  <CheckCircle2 size={36} color="var(--accent-primary)" style={{ margin: '0 auto 12px' }} />
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Message Ready!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '18px' }}>
                    Thank you for reaching out. You can also email me directly at {PROFILE.email}.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    aria-label="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={inputStyle}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    aria-label="Your Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={inputStyle}
                  />
                  <textarea
                    required
                    rows={4}
                    placeholder="Your Message"
                    aria-label="Your Message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                  <div>
                    <Magnet>
                      <button type="submit" className="btn btn-primary">
                        <Send size={16} />
                        <span>Send Message</span>
                      </button>
                    </Magnet>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid var(--border-subtle)',
  background: 'var(--bg-primary)',
  color: 'var(--text-primary)',
  fontFamily: 'inherit',
  fontSize: '0.95rem',
  outline: 'none',
};
