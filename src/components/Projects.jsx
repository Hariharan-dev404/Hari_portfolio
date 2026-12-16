import { useState } from 'react';
import { ExternalLink, Code2, Layers, CheckCircle2 } from 'lucide-react';
import FadeContent from './reactbits/FadeContent';
import SpotlightCard from './reactbits/SpotlightCard';
import TiltedCard from './reactbits/TiltedCard';
import Magnet from './reactbits/Magnet';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from '../data/portfolioData';

export default function Projects() {
  const [activeSteps, setActiveSteps] = useState({
    'book-rental': 0,
    mindmate: 0,
    'ember-spice': 0,
  });

  return (
    <section id="projects" className="section">
      <div className="container">
        <FadeContent>
          <span className="section-label">Featured Projects</span>
          <h2 className="section-title">Selected case studies &amp; builds</h2>
          <p className="section-subtitle">
            In-depth walkthroughs of my full-stack, AI, and WordPress projects—highlighting actual
            implemented workflows and architecture.
          </p>
        </FadeContent>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
          {FEATURED_PROJECTS.map((project, idx) => {
            const activeStepIdx = activeSteps[project.id] ?? 0;
            const currentStep = project.workflow[activeStepIdx];

            return (
              <FadeContent key={project.id} delay={idx * 80}>
                <TiltedCard maxTilt={3} scale={1.008} style={{ borderRadius: 'var(--radius-xl)' }}>
                  <SpotlightCard style={{ padding: '0', borderRadius: 'var(--radius-xl)' }}>
                    {/* Browser-style Product Mockup Header */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 24px',
                        background: 'var(--bg-surface)',
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', opacity: 0.7 }} />
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#f59e0b', opacity: 0.7 }} />
                        <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981', opacity: 0.7 }} />
                      </div>
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                        {project.category}
                      </span>
                    </div>

                    <div style={{ padding: '32px' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: '16px',
                          marginBottom: '18px',
                        }}
                      >
                        <div>
                          <h3 style={{ fontSize: 'clamp(1.45rem, 2.6vw, 1.9rem)', marginTop: '2px' }}>
                            {project.title}
                          </h3>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                          {project.github && (
                            <Magnet>
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-secondary"
                                style={{ padding: '9px 16px', fontSize: '0.88rem' }}
                              >
                                <Code2 size={16} />
                                <span>GitHub</span>
                              </a>
                            </Magnet>
                          )}
                          {project.live && (
                            <Magnet>
                              <a
                                href={project.live}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-primary"
                                style={{ padding: '9px 16px', fontSize: '0.88rem' }}
                              >
                                <ExternalLink size={16} />
                                <span>Live Website</span>
                              </a>
                            </Magnet>
                          )}
                          {project.staticLive && (
                            <a
                              href={project.staticLive}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-secondary"
                              style={{ padding: '9px 16px', fontSize: '0.88rem' }}
                            >
                              <ExternalLink size={16} />
                              <span>Static Mirror</span>
                            </a>
                          )}
                        </div>
                      </div>

                      <p
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '1rem',
                          margin: '0 0 20px 0',
                          maxWidth: '820px',
                        }}
                      >
                        {project.summary}
                      </p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                        {project.tech.map((t) => (
                          <span key={t} className="badge">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div
                        style={{
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-md)',
                          padding: '20px',
                          marginBottom: '20px',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                            marginBottom: '12px',
                          }}
                        >
                          <Layers size={15} color={project.accent} />
                          <span>Interactive Workflow Walkthrough</span>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                          {project.workflow.map((w, sIdx) => (
                            <button
                              key={w.step}
                              type="button"
                              onClick={() =>
                                setActiveSteps((prev) => ({ ...prev, [project.id]: sIdx }))
                              }
                              style={{
                                padding: '7px 14px',
                                borderRadius: '999px',
                                border: '1px solid',
                                borderColor:
                                  activeStepIdx === sIdx ? project.accent : 'var(--border-subtle)',
                                background:
                                  activeStepIdx === sIdx ? project.accent : 'var(--bg-card)',
                                color: activeStepIdx === sIdx ? '#ffffff' : 'var(--text-secondary)',
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                              }}
                            >
                              {w.step}. {w.title}
                            </button>
                          ))}
                        </div>

                        {currentStep && (
                          <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--text-primary)' }}>
                            <strong>{currentStep.title}:</strong> {currentStep.detail}
                          </p>
                        )}
                      </div>

                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                          gap: '10px',
                          marginBottom: '16px',
                        }}
                      >
                        {project.highlights.map((h) => (
                          <div
                            key={h}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '8px',
                              fontSize: '0.9rem',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <CheckCircle2
                              size={16}
                              color={project.accent}
                              style={{ flexShrink: 0, marginTop: '3px' }}
                            />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      <div
                        style={{
                          fontSize: '0.84rem',
                          color: 'var(--text-muted)',
                          paddingTop: '14px',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        <strong>Architecture:</strong> {project.architecture}
                      </div>
                    </div>
                  </SpotlightCard>
                </TiltedCard>
              </FadeContent>
            );
          })}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            marginTop: '28px',
          }}
        >
          {OTHER_PROJECTS.map((proj, idx) => (
            <FadeContent key={proj.title} delay={idx * 80}>
              <TiltedCard maxTilt={5} scale={1.015} style={{ height: '100%', borderRadius: 'var(--radius-lg)' }}>
                <SpotlightCard style={{ padding: '24px', height: '100%' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--accent-primary)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {proj.category}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', margin: '6px 0 10px' }}>{proj.title}</h3>
                  <p style={{ margin: '0 0 14px 0', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {proj.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {proj.tech.map((t) => (
                      <span key={t} className="badge">
                        {t}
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
