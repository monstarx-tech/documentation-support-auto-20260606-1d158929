import React, { useRef, useState, useEffect } from 'react';
import { Search, GitBranch, Calendar, ChevronRight } from 'lucide-react';
import { siteContent } from '../../../lib/siteContent';

const { process: proc } = siteContent;

const iconMap: Record<string, React.ReactNode> = {
  search: <Search size={18} />,
  'git-branch': <GitBranch size={18} />,
  calendar: <Calendar size={18} />,
};

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export default function PathMappingProcess() {
  const { ref: sectionRef, inView } = useInView();

  return (
    <section
      id="process"
      className="section-band-alt"
      ref={sectionRef}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <div className="max-content">
        {/* Section header */}
        <div style={{ marginBottom: '64px' }}>
          <span className="doc-label" style={{ display: 'block', marginBottom: '12px' }}>
            {proc.sectionLabel}
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 600,
              letterSpacing: '-0.025em',
              marginBottom: '16px',
              maxWidth: '600px',
            }}
          >
            {proc.heading}
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '540px',
              lineHeight: 1.75,
            }}
          >
            {proc.subheading}
          </p>
        </div>

        {/* Desktop: horizontal connector line */}
        <div
          className="process-timeline"
          style={{ position: 'relative' }}
        >
          {/* Connecting line — desktop */}
          <div
            className="timeline-line"
            style={{
              position: 'absolute',
              top: '28px',
              left: '0',
              right: '0',
              height: '1px',
              background:
                'linear-gradient(to right, var(--color-border-subtle), var(--color-accent), var(--color-border-subtle))',
              opacity: inView ? 1 : 0,
              transition: 'opacity 0.8s ease 0.3s',
            }}
          />

          {/* Phase cards grid */}
          <div
            className="process-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '32px',
              position: 'relative',
            }}
          >
            {proc.phases.map((phase, i) => (
              <div
                key={phase.step}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateY(0)' : 'translateY(32px)',
                  transition: `opacity 0.6s ease ${0.2 + i * 0.15}s, transform 0.6s ease ${0.2 + i * 0.15}s`,
                }}
              >
                {/* Step node */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '24px',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: 'var(--color-bg)',
                      border: '2px solid var(--color-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-accent)',
                      flexShrink: 0,
                      zIndex: 1,
                      position: 'relative',
                    }}
                  >
                    {iconMap[phase.icon]}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      color: 'var(--color-text-faint)',
                      textTransform: 'uppercase',
                    }}
                  >
                    Phase {phase.step}
                  </span>
                </div>

                {/* Card */}
                <div
                  className="card"
                  style={{
                    borderLeft: '3px solid var(--color-accent)',
                    overflow: 'hidden',
                  }}
                >
                  {/* Image */}
                  <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
                    <img
                      src={phase.image}
                      alt={phase.imageAlt}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.7) saturate(0.8)',
                      }}
                      loading="lazy"
                    />
                    {/* Outcome badge */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '12px',
                        left: '12px',
                        background: 'rgba(15,23,42,0.88)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '4px',
                        padding: '4px 10px',
                        fontSize: '0.6875rem',
                        fontWeight: 600,
                        color: 'var(--color-accent)',
                        letterSpacing: '0.06em',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      ✓ {phase.outcome}
                    </div>
                  </div>

                  {/* Content */}
                  <div style={{ padding: '20px 20px 24px' }}>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        marginBottom: '8px',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {phase.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--color-text-muted)',
                        lineHeight: 1.65,
                        marginBottom: '16px',
                      }}
                    >
                      {phase.detail}
                    </p>

                    {/* Bullets */}
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0 0 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                      }}
                    >
                      {phase.bullets.map((b) => (
                        <li
                          key={b}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '8px',
                            fontSize: '0.8125rem',
                            color: 'var(--color-text-muted)',
                          }}
                        >
                          <span
                            style={{
                              color: 'var(--color-accent)',
                              marginTop: '2px',
                              flexShrink: 0,
                              fontSize: '0.75rem',
                            }}
                          >
                            —
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Inline CTA */}
                    <a
                      href={phase.cta.href}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.8125rem',
                        color: 'var(--color-accent)',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 500,
                        textDecoration: 'none',
                        borderBottom: '1px solid transparent',
                        transition: 'border-color 0.15s ease',
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor =
                          'var(--color-accent)')
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor =
                          'transparent')
                      }
                    >
                      {phase.cta.label}
                      <ChevronRight size={13} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid {
            grid-template-columns: 1fr !important;
          }
          .timeline-line {
            display: none;
          }
        }
        @media (max-width: 640px) {
          .process-grid {
            gap: 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
