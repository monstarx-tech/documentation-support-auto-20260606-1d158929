import React, { useState, useEffect } from 'react';
import { siteContent } from '../../../lib/siteContent';

const { hero, nav } = siteContent;

// ─── Nav Component ───────────────────────────────────────────────────────────

function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled
          ? 'rgba(15, 23, 42, 0.96)'
          : 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border-subtle)',
        transition: 'background 0.2s ease',
      }}
    >
      <div className="max-content">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '60px',
          }}
        >
          {/* Logo */}
          <a
            href="#"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '1rem',
              color: 'var(--color-text)',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--color-accent)',
              }}
            />
            Pathline
            <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>
              &nbsp;Docs Studio
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex"
            style={{ alignItems: 'center', gap: '32px' }}
          >
            {nav.links.map((link) => (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
            <a href={nav.cta.href} className="btn-primary" style={{ fontSize: '0.8125rem', padding: '8px 16px' }}>
              {nav.cta.label}
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
            }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: '22px',
                  height: '1.5px',
                  background: 'var(--color-text)',
                  borderRadius: '1px',
                  transition: 'transform 0.2s ease, opacity 0.2s ease',
                  transform:
                    menuOpen && i === 0
                      ? 'translateY(6.5px) rotate(45deg)'
                      : menuOpen && i === 2
                      ? 'translateY(-6.5px) rotate(-45deg)'
                      : 'none',
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div
            className="md:hidden"
            style={{
              borderTop: '1px solid var(--color-border-subtle)',
              paddingBottom: '16px',
              animation: 'fadeSlideUp 0.2s ease forwards',
            }}
          >
            {nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'block',
                  padding: '12px 0',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9375rem',
                  color: 'var(--color-text-muted)',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href={nav.cta.href}
              onClick={() => setMenuOpen(false)}
              className="btn-primary"
              style={{ marginTop: '16px', display: 'inline-flex' }}
            >
              {nav.cta.label}
            </a>
          </div>
        )}
      </div>

      {/* Breadcrumb rail — desktop */}
      <div
        className="hidden lg:block"
        style={{
          borderTop: '1px solid var(--color-border-subtle)',
          background: 'rgba(15, 23, 42, 0.6)',
        }}
      >
        <div className="max-content">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              height: '28px',
              fontSize: '0.6875rem',
              fontFamily: 'var(--font-body)',
              color: 'var(--color-text-faint)',
              fontWeight: 500,
              letterSpacing: '0.06em',
            }}
          >
            <span>docs.pathlinedocs.studio</span>
            <span style={{ color: 'var(--color-border-subtle)' }}>/</span>
            <span style={{ color: 'var(--color-accent)' }}>overview</span>
          </div>
        </div>
      </div>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

export default function ProblemFramingHero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <SiteNav />

      <section
        id="hero"
        className="section-band grid-lines-bg"
        style={{
          paddingTop: '160px',
          paddingBottom: '96px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div className="max-content">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '64px',
              alignItems: 'center',
            }}
            className="hero-grid"
          >
            {/* Left: Narrative */}
            <div
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s ease, transform 0.7s ease',
              }}
            >
              {/* Eyebrow */}
              <div style={{ marginBottom: '24px' }}>
                <span className="doc-label">{hero.eyebrow}</span>
              </div>

              {/* Headline */}
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  color: 'var(--color-text)',
                  marginBottom: '24px',
                }}
              >
                Your product ships fast.{' '}
                <span
                  style={{
                    color: 'var(--color-accent)',
                    display: 'block',
                    fontStyle: 'italic',
                    fontWeight: 400,
                  }}
                >
                  Your docs can't lag behind.
                </span>
              </h1>

              {/* Subheadline */}
              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.75,
                  color: 'var(--color-text-muted)',
                  marginBottom: '32px',
                  maxWidth: '520px',
                }}
              >
                {hero.subheadline}
              </p>

              {/* CTAs */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '32px',
                }}
              >
                <a href={hero.primaryCta.href} className="btn-primary">
                  {hero.primaryCta.label}
                </a>
                <a href={hero.secondaryCta.href} className="btn-ghost">
                  {hero.secondaryCta.label}
                  <span style={{ color: 'var(--color-accent)', marginLeft: '4px' }}>→</span>
                </a>
              </div>

              {/* Audience filter doc-note */}
              <div className="doc-note" style={{ maxWidth: '420px' }}>
                <strong>NOTE</strong> &nbsp;{hero.audience}
              </div>
            </div>

            {/* Right: Storyboard */}
            <div
              className="hero-storyboard"
              style={{
                position: 'relative',
                height: '420px',
                opacity: loaded ? 1 : 0,
                transition: 'opacity 0.9s ease 0.2s',
              }}
            >
              {hero.storyboard.map((card, i) => {
                const offsets: Array<{ top: string; right: string; left?: string; zIndex: number; rotate: string }> = [
                  { top: '0px',   right: '0px',   zIndex: 3, rotate: '1.5deg'  },
                  { top: '60px',  right: '32px',  zIndex: 2, rotate: '-1deg'   },
                  { top: '120px', right: '64px',  zIndex: 1, rotate: '2deg'    },
                ];
                const o = offsets[i];

                return (
                  <div
                    key={card.label}
                    style={{
                      position: 'absolute',
                      top: o.top,
                      right: o.right,
                      zIndex: o.zIndex,
                      width: 'clamp(260px, 80%, 380px)',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: '1px solid var(--color-border-subtle)',
                      background: 'var(--color-secondary)',
                      boxShadow: '0 8px 40px rgba(0,0,0,0.45)',
                      transform: `rotate(${o.rotate})`,
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = 'rotate(0deg) scale(1.02)';
                      (e.currentTarget as HTMLDivElement).style.zIndex = '10';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.transform = `rotate(${o.rotate})`;
                      (e.currentTarget as HTMLDivElement).style.zIndex = String(o.zIndex);
                    }}
                  >
                    {/* Window chrome */}
                    <div
                      style={{
                        background: 'rgba(15,23,42,0.9)',
                        padding: '8px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        borderBottom: '1px solid var(--color-border-subtle)',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '5px' }}>
                        {['#FF5F57', '#FFBD2E', '#28CA42'].map((c) => (
                          <span
                            key={c}
                            style={{
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                              background: c,
                              display: 'block',
                            }}
                          />
                        ))}
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.6875rem',
                          color: 'var(--color-text-faint)',
                          flex: 1,
                          textAlign: 'center',
                        }}
                      >
                        {card.caption}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.625rem',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          color:
                            card.label === 'After'
                              ? 'var(--color-accent)'
                              : card.label === 'Before'
                              ? '#F59E0B'
                              : '#A78BFA',
                          textTransform: 'uppercase',
                        }}
                      >
                        {card.label}
                      </span>
                    </div>
                    <img
                      src={card.image}
                      alt={card.alt}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile storyboard — shown only on small screens via CSS */}
        <style>{`
          @media (max-width: 768px) {
            .hero-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
            .hero-storyboard {
              height: 220px !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}
