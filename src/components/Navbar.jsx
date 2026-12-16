import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      style={{
        position: 'sticky',
        top: '14px',
        zIndex: 50,
        padding: '0 16px',
        pointerEvents: 'none',
      }}
    >
      <div
        className="container"
        style={{
          pointerEvents: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '62px',
          background: 'rgba(14, 7, 10, 0.8)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '999px',
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.55)',
          padding: '0 24px',
        }}
      >
        <a
          href="#hero"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.15rem',
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
          }}
        >
          Hariharan<span style={{ color: 'var(--accent-primary)' }}>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontSize: '0.86rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  background: isActive ? 'var(--accent-primary)' : 'transparent',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  transition: 'all 0.2s ease',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '999px',
            padding: '8px',
            cursor: 'pointer',
            color: '#FFFFFF',
          }}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div
          style={{
            pointerEvents: 'auto',
            marginTop: '10px',
            background: 'rgba(20, 10, 14, 0.96)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '20px',
            padding: '16px 20px',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                fontSize: '0.96rem',
                fontWeight: 600,
                color: active === link.href ? '#FFFFFF' : 'var(--text-secondary)',
                padding: '10px 12px',
                borderRadius: '10px',
                background: active === link.href ? 'var(--accent-primary)' : 'transparent',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .mobile-menu-btn {
          display: none;
        }
        @media (max-width: 820px) {
          .desktop-nav {
            display: none;
          }
          .mobile-menu-btn {
            display: inline-flex;
          }
        }
      `}</style>
    </header>
  );
}
