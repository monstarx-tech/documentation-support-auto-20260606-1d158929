import React, { useRef, useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteContent } from '../../../lib/siteContent';

const { playbook } = siteContent;

function useInView(threshold = 0.12) {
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

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        borderTop: '1px solid var(--color-border-subtle)',
        paddingTop: '12px',
        marginTop: '12px',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '12px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          padding: 0,
          color: 'var(--color-text)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: 'var(--color-text)',
            lineHeight: 1.5,
          }}
        >
          Q: {q}
        </span>
        <span
          style={{
            color: 'var(--color-accent)',
            transition: 'transform 0.2s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            flexShrink: 0,
            marginTop: '2px',
          }}
        >
          <ChevronDown size={14} />
        </span>
      </button>
      {open && (
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.65,
            marginTop: '8px',
            paddingLeft: '0',
            animation: 'fadeSlideUp 0.2s ease',
          }}
        >
          {a}
        </p>
      )}
    </div>
  );
}

function PlaybookModule({
  mod,
  index,
  inView,
}: {
  mod: typeof playbook.modules[number];
  index: number;
  inView: boolean;
}) {
  const isImageLeft = mod.imagePosition === 'left';

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '64px',
        alignItems: 'center',
        paddingBottom: '80px',
        marginBottom: '80px',
        borderBottom: index < playbook.modules.length - 1
          ? '1px solid var(--color-border-subtle)'
          : 'none',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.65s ease ${index * 0.2}s, transform 0.65s ease ${index * 0.2}s`,
      }}
      className="playbook-module"
    >
      {/* Image side */}
      <div
        style={{
          order: isImageLeft ? 0 : 1,
        }}
        className="playbook-image-col"
      >
        <div
          style={{
            borderRadius: '10px',
            overflow: 'hidden',
            position: 'relative',
            border: '1px solid var(--color-border-subtle)',
          }}
        >
          {/* Window chrome for doc feel */}
          <div
            style={{
              background: 'rgba(15,23,42,0.95)',
              padding: '8px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              borderBottom: '1px solid var(--color-border-subtle)',
            }}
          >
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
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.6875rem',
                color: 'var(--color-text-faint)',
                marginLeft: '8px',
              }}
            >
              {mod.title.toLowerCase()}.md
            </span>
          </div>
          <img
            src={mod.image}
            alt={mod.imageAlt}
            loading="lazy"
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              display: 'block',
              filter: 'brightness(0.75) saturate(0.85)',
            }}
          />
        </div>
      </div>

      {/* Text side */}
      <div
        style={{
          order: isImageLeft ? 1 : 0,
        }}
        className="playbook-text-col"
      >
        {/* Section label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '16px',
          }}
        >
          <span
            style={{
              width: '24px',
              height: '1px',
              background: 'var(--color-accent)',
              display: 'block',
            }}
          />
          <span className="doc-label">{mod.title}</span>
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.35rem, 3vw, 1.875rem)',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
            marginBottom: '20px',
          }}
        >
          {mod.heading}
        </h3>

        {mod.body.map((para, i) => (
          <p
            key={i}
            style={{
              fontSize: '0.9375rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.75,
              marginBottom: i < mod.body.length - 1 ? '14px' : '24px',
            }}
          >
            {para}
          </p>
        ))}

        {/* Mini FAQ */}
        <div
          style={{
            background: 'rgba(30,41,59,0.5)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: '8px',
            padding: '16px 20px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-text-faint)',
              marginBottom: '12px',
            }}
          >
            // FAQ
          </div>
          {mod.faq.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OngoingSupportPlaybook() {
  const { ref, inView } = useInView();

  return (
    <section id="support" className="section-band-alt" ref={ref}>
      <div className="max-content">
        {/* Header */}
        <div style={{ marginBottom: '72px' }}>
          <span className="doc-label" style={{ display: 'block', marginBottom: '12px' }}>
            {playbook.sectionLabel}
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
            {playbook.heading}
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '520px',
              lineHeight: 1.75,
            }}
          >
            {playbook.subheading}
          </p>
        </div>

        {/* Modules */}
        {playbook.modules.map((mod, i) => (
          <PlaybookModule key={mod.id} mod={mod} index={i} inView={inView} />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .playbook-module {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .playbook-image-col {
            order: 0 !important;
          }
          .playbook-text-col {
            order: 1 !important;
          }
        }
        @media (max-width: 640px) {
          .playbook-module {
            padding-bottom: 48px !important;
            margin-bottom: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
