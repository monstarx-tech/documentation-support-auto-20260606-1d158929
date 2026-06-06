import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronDown, Search, Layers, RefreshCw } from 'lucide-react';
import { siteContent } from '../../../lib/siteContent';

const { services } = siteContent;

const iconMap: Record<string, React.ReactNode> = {
  search: <Search size={15} />,
  layers: <Layers size={15} />,
  'refresh-cw': <RefreshCw size={15} />,
};

function useInView(threshold = 0.1) {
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

export default function ServicesAsDocTree() {
  const [activeCategory, setActiveCategory] = useState<string>('discovery');
  const [mobileOpen, setMobileOpen] = useState<string | null>('discovery');
  const { ref, inView } = useInView();

  const active = services.categories.find((c) => c.id === activeCategory)!;

  return (
    <section id="services" className="section-band-alt" ref={ref}>
      <div className="max-content">
        {/* Header */}
        <div style={{ marginBottom: '56px' }}>
          <span className="doc-label" style={{ display: 'block', marginBottom: '12px' }}>
            {services.sectionLabel}
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              fontWeight: 600,
              letterSpacing: '-0.025em',
              marginBottom: '14px',
            }}
          >
            {services.heading}
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '520px',
              lineHeight: 1.75,
            }}
          >
            {services.subheading}
          </p>
        </div>

        {/* Desktop two-column layout */}
        <div
          className="services-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr',
            gap: '0',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: '10px',
            overflow: 'hidden',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          {/* Left: Doc Tree Nav */}
          <div
            className="services-tree"
            style={{
              background: 'rgba(15,23,42,0.7)',
              borderRight: '1px solid var(--color-border-subtle)',
              padding: '20px 0',
            }}
          >
            {/* File-tree header */}
            <div
              style={{
                padding: '0 16px 16px',
                borderBottom: '1px solid var(--color-border-subtle)',
                marginBottom: '8px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  color: 'var(--color-text-faint)',
                  fontWeight: 500,
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--color-accent)',
                    display: 'inline-block',
                  }}
                />
                pathline-services /
              </div>
            </div>

            {/* Tree items */}
            {services.categories.map((cat) => (
              <div key={cat.id}>
                {/* Category root */}
                <button
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '9px 16px',
                    background:
                      activeCategory === cat.id
                        ? 'var(--color-accent-dim)'
                        : 'transparent',
                    border: 'none',
                    borderLeft:
                      activeCategory === cat.id
                        ? '2px solid var(--color-accent)'
                        : '2px solid transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color:
                      activeCategory === cat.id
                        ? 'var(--color-text)'
                        : 'var(--color-text-muted)',
                    transition: 'background 0.15s, color 0.15s',
                  }}
                >
                  <span
                    style={{
                      color:
                        activeCategory === cat.id
                          ? 'var(--color-accent)'
                          : 'var(--color-text-faint)',
                      transition: 'color 0.15s',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {activeCategory === cat.id ? (
                      <ChevronDown size={13} />
                    ) : (
                      <ChevronRight size={13} />
                    )}
                  </span>
                  <span
                    style={{
                      color: activeCategory === cat.id ? 'var(--color-accent)' : 'inherit',
                    }}
                  >
                    {iconMap[cat.icon]}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      fontWeight: activeCategory === cat.id ? 600 : 400,
                    }}
                  >
                    {cat.title}
                  </span>
                </button>

                {/* Children (shown when active) */}
                {activeCategory === cat.id && (
                  <div style={{ paddingBottom: '4px' }}>
                    {cat.items.map((item) => (
                      <div
                        key={item.name}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '8px',
                          padding: '6px 16px 6px 36px',
                          position: 'relative',
                        }}
                      >
                        {/* Dotted leader line */}
                        <div
                          style={{
                            position: 'absolute',
                            left: '24px',
                            top: 0,
                            bottom: 0,
                            width: '1px',
                            borderLeft: '1px dotted var(--color-border-subtle)',
                          }}
                        />
                        <span
                          style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '0.8125rem',
                            color: 'var(--color-text-muted)',
                            lineHeight: 1.4,
                          }}
                        >
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right: Content pane */}
          <div
            style={{
              background: 'var(--color-secondary)',
              padding: '32px',
              minHeight: '420px',
            }}
          >
            {/* Pane header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '24px',
                paddingBottom: '16px',
                borderBottom: '1px solid var(--color-border-subtle)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.6875rem',
                  color: 'var(--color-text-faint)',
                  fontWeight: 400,
                }}
              >
                services /
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.6875rem',
                  color: 'var(--color-accent)',
                  fontWeight: 600,
                }}
              >
                {active.id}
              </span>
            </div>

            <div
              style={{ color: 'var(--color-accent)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              {iconMap[active.icon]}
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                marginBottom: '8px',
              }}
            >
              {active.title}
            </h3>
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--color-text-muted)',
                marginBottom: '28px',
                lineHeight: 1.7,
              }}
            >
              {active.description}
            </p>

            {/* Service items */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '16px',
                marginBottom: '28px',
              }}
              className="services-items-grid"
            >
              {active.items.map((item) => (
                <div
                  key={item.name}
                  className="card"
                  style={{
                    padding: '16px 18px',
                    borderLeft: '2px solid var(--color-accent)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      marginBottom: '6px',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{
                      fontSize: '0.8125rem',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.6,
                    }}
                  >
                    {item.benefit}
                  </div>
                </div>
              ))}
            </div>

            {/* Doc Note — localization */}
            <div className="doc-note">
              <strong>NOTE</strong>&nbsp; {services.note}
            </div>
          </div>
        </div>

        {/* Supplementary image */}
        <div
          style={{
            marginTop: '48px',
            borderRadius: '10px',
            overflow: 'hidden',
            position: 'relative',
            height: '240px',
            border: '1px solid var(--color-border-subtle)',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.7s ease 0.3s',
          }}
        >
          <img
            src={services.image}
            alt={services.imageAlt}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.5) saturate(0.7)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              padding: '0 48px',
            }}
          >
            <div>
              <div className="doc-label" style={{ marginBottom: '8px' }}>
                Our working model
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.75rem)',
                  fontWeight: 500,
                  color: 'var(--color-text)',
                  maxWidth: '560px',
                  lineHeight: 1.35,
                }}
              >
                Documentation is a product, not a one-time deliverable.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile accordion */}
        <div className="services-mobile" style={{ display: 'none', marginTop: '24px' }}>
          {services.categories.map((cat) => (
            <div
              key={cat.id}
              style={{
                border: '1px solid var(--color-border-subtle)',
                borderRadius: '8px',
                marginBottom: '12px',
                overflow: 'hidden',
              }}
            >
              <button
                onClick={() =>
                  setMobileOpen(mobileOpen === cat.id ? null : cat.id)
                }
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  background:
                    mobileOpen === cat.id
                      ? 'var(--color-accent-dim)'
                      : 'var(--color-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-text)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span style={{ color: 'var(--color-accent)' }}>{iconMap[cat.icon]}</span>
                  {cat.title}
                </span>
                {mobileOpen === cat.id ? (
                  <ChevronDown size={16} style={{ color: 'var(--color-accent)' }} />
                ) : (
                  <ChevronRight size={16} style={{ color: 'var(--color-text-faint)' }} />
                )}
              </button>
              {mobileOpen === cat.id && (
                <div style={{ padding: '16px', background: 'var(--color-secondary)' }}>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--color-text-muted)',
                      marginBottom: '16px',
                      lineHeight: 1.65,
                    }}
                  >
                    {cat.description}
                  </p>
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      style={{
                        paddingLeft: '12px',
                        borderLeft: '2px solid var(--color-accent)',
                        marginBottom: '12px',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          color: 'var(--color-text)',
                          marginBottom: '4px',
                        }}
                      >
                        {item.name}
                      </div>
                      <div
                        style={{
                          fontSize: '0.8125rem',
                          color: 'var(--color-text-muted)',
                          lineHeight: 1.55,
                        }}
                      >
                        {item.benefit}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-layout {
            display: none !important;
          }
          .services-mobile {
            display: block !important;
          }
          .services-items-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
