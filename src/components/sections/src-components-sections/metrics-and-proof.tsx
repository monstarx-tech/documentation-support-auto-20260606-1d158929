import React, { useRef, useState, useEffect } from 'react';
import { siteContent } from '../../../lib/siteContent';

const { metrics } = siteContent;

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

export default function MetricsAndProof() {
  const { ref, inView } = useInView();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });
  };

  return (
    <section id="results" className="section-band" ref={ref} style={{ position: 'relative' }}>
      {/* Ambient accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(to right, transparent, var(--color-accent), transparent)',
          opacity: 0.4,
        }}
      />

      <div className="max-content">
        {/* Header */}
        <div style={{ marginBottom: '56px' }}>
          <span className="doc-label" style={{ display: 'block', marginBottom: '12px' }}>
            {metrics.sectionLabel}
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
            {metrics.heading}
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '480px',
              lineHeight: 1.75,
            }}
          >
            {metrics.subheading}
          </p>
        </div>

        {/* ── Band 1: Metrics Grid ────────────────────── */}
        <div
          className="metrics-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1px',
            background: 'var(--color-border-subtle)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: '10px',
            overflow: 'hidden',
            marginBottom: '48px',
          }}
        >
          {metrics.stats.map((stat, i) => (
            <div
              key={i}
              style={{
                background: 'var(--color-secondary)',
                padding: '32px 28px',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 700,
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                  marginBottom: '10px',
                  letterSpacing: '-0.03em',
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.6,
                  fontFamily: 'var(--font-body)',
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── Band 2: Client Logo Strip ───────────────── */}
        <div
          style={{
            padding: '28px 32px',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: '10px',
            background: 'rgba(30,41,59,0.4)',
            marginBottom: '48px',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.6s ease 0.3s',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-text-faint)',
              marginBottom: '20px',
              textAlign: 'center',
            }}
          >
            Trusted by developer-first teams
          </div>
          <div
            className="logo-strip"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '48px',
              flexWrap: 'wrap',
            }}
          >
            {metrics.clients.map((client) => (
              <div
                key={client.name}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {/* Stylized text logo */}
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    color: 'var(--color-text-faint)',
                    filter: 'grayscale(1)',
                    opacity: 0.55,
                    transition: 'opacity 0.15s ease',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = '0.9')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.opacity = '0.55')}
                >
                  {client.name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.5625rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-faint)',
                    opacity: 0.4,
                  }}
                >
                  {client.domain}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Band 3: Support Story Cards ─────────────── */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.6875rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-text-faint)',
              }}
            >
              // support stories
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  border: '1px solid var(--color-border-subtle)',
                  background: 'transparent',
                  cursor: canScrollLeft ? 'pointer' : 'default',
                  color: canScrollLeft ? 'var(--color-text)' : 'var(--color-text-faint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  transition: 'border-color 0.15s, color 0.15s',
                }}
              >
                ←
              </button>
              <button
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '6px',
                  border: '1px solid var(--color-border-subtle)',
                  background: 'transparent',
                  cursor: canScrollRight ? 'pointer' : 'default',
                  color: canScrollRight ? 'var(--color-text)' : 'var(--color-text-faint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  transition: 'border-color 0.15s, color 0.15s',
                }}
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="snap-scroll-x"
            style={{
              display: 'flex',
              gap: '16px',
              overflowX: 'auto',
              paddingBottom: '8px',
              scrollbarWidth: 'none',
            }}
          >
            {metrics.stories.map((story, i) => (
              <div
                key={i}
                className="snap-item"
                style={{
                  minWidth: '300px',
                  maxWidth: '320px',
                  flexShrink: 0,
                  background: 'var(--color-secondary)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: '8px',
                  padding: '20px 20px 20px 20px',
                  borderLeft: '3px solid var(--color-accent)',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'translateX(0)' : 'translateX(20px)',
                  transition: `opacity 0.5s ease ${0.4 + i * 0.1}s, transform 0.5s ease ${0.4 + i * 0.1}s`,
                }}
              >
                {/* Inline comment style header */}
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6875rem',
                    color: 'var(--color-accent)',
                    marginBottom: '12px',
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                  }}
                >
                  /* story */
                </div>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-text)',
                    lineHeight: 1.7,
                    marginBottom: '16px',
                    fontStyle: 'italic',
                  }}
                >
                  "{story.quote}"
                </p>
                <hr className="divider" style={{ marginBottom: '12px' }} />
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    marginBottom: '2px',
                  }}
                >
                  {story.author}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.6875rem',
                    color: 'var(--color-text-faint)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {story.company}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .metrics-grid {
            grid-template-columns: 1fr !important;
          }
          .logo-strip {
            gap: 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
