import { ArrowRight, Code2, Globe, Mail, Sparkles } from 'lucide-react';
import FluxLines from './reactbits/FluxLines';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import Magnet from './reactbits/Magnet';
import Lanyard from './reactbits/Lanyard';
import { PROFILE } from '../data/portfolioData';
import profileImg from '../assets/images/hariharan-hero-cutout.jpg';

const FLOATING_BADGES = ['React + Vite', 'UI/UX & Figma', 'WordPress', 'Spring Boot & MySQL'];

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero-dark-section"
      style={{
        position: 'relative',
        padding: '84px 0 112px',
        overflow: 'hidden',
        background: '#090609',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <FluxLines
          colors={['#DC143C', '#8B0000', '#FF1744']}
          glow={2}
          rimWidth={0.2}
          lineWidth={1}
          flowDirection="down"
          mouseInteraction
          clickSwirl
          lightMode={false}
          opacity={0.75}
        />
      </div>

      <div
        className="container hero-grid"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: '32px',
          alignItems: 'center',
        }}
      >
        <div>
        <div className="section-label" style={{ marginBottom: '20px' }}>
          <Sparkles size={13} />
          <span>DESIGN-MINDED DEVELOPER</span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5.4rem)',
            fontWeight: 700,
            marginBottom: '12px',
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            color: '#FFFFFF',
          }}
        >
          <SplitText text="HARI" />
          <span style={{ color: 'var(--accent-primary)' }}>
            <SplitText text="HARAN" delay={0.12} />
          </span>
        </h1>

        <div
          style={{
            width: '88px',
            height: '3px',
            background: 'linear-gradient(90deg, #DC143C, #FF1744, transparent)',
            marginBottom: '22px',
            borderRadius: '999px',
          }}
        />

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.3rem, 2.5vw, 1.8rem)',
            color: '#FFFFFF',
            margin: '0 0 14px 0',
          }}
        >
          <BlurText text={PROFILE.role} delay={160} />
        </p>

        <p
          style={{
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            maxWidth: '580px',
            margin: '0 0 30px 0',
          }}
        >
          {PROFILE.tagline}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
          {FLOATING_BADGES.map((b) => (
            <span key={b} className="badge">
              {b}
            </span>
          ))}
        </div>

        <div className="hero-cta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
          <Magnet>
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </a>
          </Magnet>

          <Magnet>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
          </Magnet>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="btn btn-secondary"
            style={{ padding: '12px 14px' }}
          >
            <Code2 size={18} />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="btn btn-secondary"
            style={{ padding: '12px 14px' }}
          >
            <Globe size={18} />
          </a>
        </div>
        </div>

        <div className="hero-lanyard-wrap" style={{ width: '100%', height: '520px', position: 'relative' }}>
          <Lanyard
            frontImage={profileImg}
            imageFit="cover"
            cardColor="#140A0E"
            orientation="portrait"
            finish="glossy"
            cornerRadius={0.3}
            size={0.64}
            anchor="center"
            strapLength={0.45}
            strapColor="#8B0000"
            strapWidth={0.65}
            metal="silver"
            gravity={1}
            damping={0.5}
            elasticity={0.5}
            breeze={0.5}
            interactive
            intro
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .hero-dark-section {
            padding: 40px 0 64px !important;
          }
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .hero-lanyard-wrap {
            height: 380px !important;
          }
        }
        @media (max-width: 480px) {
          .hero-cta-row .btn {
            flex: 1 1 auto;
          }
        }
      `}</style>
    </section>
  );
}
