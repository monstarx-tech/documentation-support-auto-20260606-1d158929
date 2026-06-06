import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteContent } from '../../../lib/siteContent';

const { gallery } = siteContent;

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

function ProjectTile({
  project,
  index,
  inView,
}: {
  project: typeof gallery.projects[number];
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  return (
    <div
      className="card"
      style={{
        overflow: 'hidden',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.55s ease ${0.05 + index * 0.07}s, transform 0.55s ease ${0.05 + index * 0.07}s, box-shadow 0.2s ease`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top bar */}
      <div
        style={{
          padding: '14px 16px 12px',
          borderBottom: '1px solid var(--color-border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '0.9375rem',
              color: 'var(--color-text)',
              letterSpacing: '-0.01em',
              marginBottom: '2px',
            }}
          >
            {project.name}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              color: 'var(--color-text-faint)',
              fontWeight: 500,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {project.type}
          </div>
        </div>
        <button
          onClick={() => setMobileExpanded(!mobileExpanded)}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: '1px solid var(--color-border-subtle)',
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: hovered ? 'var(--color-accent)' : 'var(--color-text-faint)',
            transition: 'color 0.15s ease, border-color 0.15s ease',
            borderColor: hovered ? 'var(--color-accent)' : undefined,
            cursor: 'pointer',
          }}
          aria-label={`View ${project.name} details`}
        >
          <ArrowUpRight size={13} />
        </button>
      </div>

      {/* Image with hover overlay */}
      <div style={{ position: 'relative', overflow: 'hidden', height: '196px' }}>
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: hovered ? 'brightness(0.4) saturate(0.65)' : 'brightness(0.72) saturate(0.8)',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'filter 0.3s ease, transform 0.35s ease',
          }}
        />

        {/* Desktop: hover outcome overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.25s ease',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              marginBottom: '8px',
            }}
          >
            Outcome
          </div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.125rem',
              fontWeight: 500,
              color: 'var(--color-text)',
              lineHeight: 1.3,
            }}
          >
            {project.outcome}
          </div>
        </div>
      </div>

      {/* Mobile expansion panel */}
      {mobileExpanded && (
        <div
          style={{
            padding: '12px 16px',
            background: 'var(--color-accent-dim)',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <p
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-text)',
              lineHeight: 1.6,
              marginBottom: '8px',
            }}
          >
            {project.description}
          </p>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--color-accent)',
            }}
          >
            ✓ {project.outcome}
          </div>
        </div>
      )}

      {/* Bottom: description + tags */}
      <div style={{ padding: '14px 16px 16px' }}>
        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.6,
            marginBottom: '12px',
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.6875rem',
                fontWeight: 500,
                padding: '3px 9px',
                borderRadius: '4px',
                background: 'rgba(56,189,248,0.08)',
                color: 'var(--color-accent)',
                border: '1px solid rgba(56,189,248,0.18)',
                letterSpacing: '0.04em',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectIndexGallery() {
  const { ref, inView } = useInView();

  return (
    <section id="work" className="section-band" ref={ref}>
      <div className="max-content">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '48px',
          }}
        >
          <div>
            <span className="doc-label" style={{ display: 'block', marginBottom: '12px' }}>
              {gallery.sectionLabel}
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: 600,
                letterSpacing: '-0.025em',
                marginBottom: '12px',
              }}
            >
              {gallery.heading}
            </h2>
            <p
              style={{
                fontSize: '1.0625rem',
                color: 'var(--color-text-muted)',
                maxWidth: '500px',
                lineHeight: 1.7,
              }}
            >
              {gallery.subheading}
            </p>
          </div>
          <a href="#start" className="btn-ghost">
            Open full project index{' '}
            <span style={{ color: 'var(--color-accent)' }}>→</span>
          </a>
        </div>

        {/*
          Desktop (≥900px): 3-column quasi-masonry with staggered column tops
          Tablet  (600–899px): 2-column flat grid
          Mobile  (<600px): 1-column flat grid — all 6 projects visible
        */}

        {/* Desktop masonry */}
        <div className="gallery-desktop" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', alignItems: 'start' }}>
          {/* Col 1 — items 0, 3 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[0, 3].map((i) => (
              <ProjectTile
                key={gallery.projects[i].id}
                project={gallery.projects[i]}
                index={i}
                inView={inView}
              />
            ))}
          </div>
          {/* Col 2 — items 1, 4 — offset top */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '40px' }}>
            {[1, 4].map((i) => (
              <ProjectTile
                key={gallery.projects[i].id}
                project={gallery.projects[i]}
                index={i}
                inView={inView}
              />
            ))}
          </div>
          {/* Col 3 — items 2, 5 — slight offset */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '20px' }}>
            {[2, 5].map((i) => (
              <ProjectTile
                key={gallery.projects[i].id}
                project={gallery.projects[i]}
                index={i}
                inView={inView}
              />
            ))}
          </div>
        </div>

        {/* Tablet grid (2 cols) */}
        <div
          className="gallery-tablet"
          style={{
            display: 'none',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '20px',
          }}
        >
          {gallery.projects.map((project, i) => (
            <ProjectTile key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* Mobile grid (1 col) */}
        <div
          className="gallery-mobile"
          style={{
            display: 'none',
            gridTemplateColumns: '1fr',
            gap: '16px',
          }}
        >
          {gallery.projects.map((project, i) => (
            <ProjectTile key={project.id} project={project} index={i} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 899px) {
          .gallery-desktop { display: none !important; }
          .gallery-tablet  { display: grid !important; }
        }
        @media (max-width: 599px) {
          .gallery-tablet { display: none !important; }
          .gallery-mobile { display: grid !important; }
        }
      `}</style>
    </section>
  );
}
