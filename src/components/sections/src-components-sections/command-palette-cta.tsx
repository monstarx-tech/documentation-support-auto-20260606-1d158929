import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, ChevronDown, Mail } from 'lucide-react';
import { siteContent } from '../../../lib/siteContent';

const { cta, brand } = siteContent;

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

type FieldValue = Record<string, string>;

function CommandRow({
  command,
  index,
  isOpen,
  onToggle,
}: {
  command: typeof cta.commands[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const [values, setValues] = useState<FieldValue>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="palette-row">
      {/* Row trigger */}
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1 }}>
          {/* Index number */}
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.6875rem',
              fontWeight: 600,
              color: 'var(--color-accent)',
              letterSpacing: '0.08em',
              opacity: 0.7,
              flexShrink: 0,
              width: '20px',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <div>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: 'var(--color-text)',
                marginBottom: '2px',
              }}
            >
              {command.label}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                color: 'var(--color-text-muted)',
              }}
            >
              {command.description}
            </div>
          </div>
        </div>

        <span
          style={{
            color: isOpen ? 'var(--color-accent)' : 'var(--color-text-faint)',
            transition: 'transform 0.2s ease, color 0.15s',
            transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
            flexShrink: 0,
          }}
        >
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </span>
      </button>

      {/* Expanded inline form */}
      {isOpen && (
        <div
          style={{
            padding: '0 20px 20px 54px',
            animation: 'fadeSlideUp 0.2s ease',
          }}
        >
          {submitted ? (
            <div
              style={{
                padding: '16px 20px',
                background: 'var(--color-accent-dim)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--color-accent)',
                fontWeight: 500,
              }}
            >
              ✓ Sent! We'll be in touch within 1–2 business days.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: command.fields.length > 2 ? 'repeat(2, 1fr)' : '1fr 1fr',
                  gap: '12px',
                  marginBottom: '14px',
                }}
                className="palette-form-grid"
              >
                {command.fields.map((field) => (
                  <div
                    key={field.name}
                    style={{
                      gridColumn: field.type === 'textarea' ? '1 / -1' : 'auto',
                    }}
                  >
                    <label
                      htmlFor={`${command.id}-${field.name}`}
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.6875rem',
                        fontWeight: 600,
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                        color: 'var(--color-text-muted)',
                        marginBottom: '5px',
                      }}
                    >
                      {field.label}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        id={`${command.id}-${field.name}`}
                        name={field.name}
                        placeholder={field.placeholder}
                        rows={3}
                        value={values[field.name] || ''}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        style={{
                          width: '100%',
                          background: 'var(--color-bg)',
                          border: '1px solid var(--color-border-subtle)',
                          borderRadius: '6px',
                          padding: '10px 12px',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.875rem',
                          color: 'var(--color-text)',
                          resize: 'vertical',
                          outline: 'none',
                          transition: 'border-color 0.15s',
                        }}
                        onFocus={(e) =>
                          ((e.target as HTMLTextAreaElement).style.borderColor =
                            'var(--color-accent)')
                        }
                        onBlur={(e) =>
                          ((e.target as HTMLTextAreaElement).style.borderColor =
                            'var(--color-border-subtle)')
                        }
                      />
                    ) : (
                      <input
                        id={`${command.id}-${field.name}`}
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={values[field.name] || ''}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        style={{
                          width: '100%',
                          background: 'var(--color-bg)',
                          border: '1px solid var(--color-border-subtle)',
                          borderRadius: '6px',
                          padding: '9px 12px',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.875rem',
                          color: 'var(--color-text)',
                          outline: 'none',
                          transition: 'border-color 0.15s',
                        }}
                        onFocus={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor =
                            'var(--color-accent)')
                        }
                        onBlur={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor =
                            'var(--color-border-subtle)')
                        }
                      />
                    )}
                  </div>
                ))}
              </div>
              <button type="submit" className="btn-primary" style={{ fontSize: '0.8125rem' }}>
                Send →
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

export default function CommandPaletteCta() {
  const { ref, inView } = useInView();
  const [openCommand, setOpenCommand] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenCommand((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="start"
      className="section-band"
      ref={ref}
      style={{
        background:
          'linear-gradient(180deg, var(--color-bg) 0%, rgba(30,41,59,0.4) 50%, var(--color-bg) 100%)',
        position: 'relative',
      }}
    >
      {/* Top ambient line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(to right, transparent, var(--color-accent), transparent)',
          opacity: 0.35,
        }}
      />

      <div className="max-content">
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '56px',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span className="doc-label" style={{ display: 'block', marginBottom: '14px' }}>
            {cta.sectionLabel}
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              marginBottom: '16px',
            }}
          >
            {cta.heading}
          </h2>
          <p
            style={{
              fontSize: '1.0625rem',
              color: 'var(--color-text-muted)',
              maxWidth: '460px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            {cta.subheading}
          </p>
        </div>

        {/* Command Palette Card */}
        <div
          style={{
            maxWidth: '720px',
            margin: '0 auto',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(28px)',
            transition: 'opacity 0.65s ease 0.15s, transform 0.65s ease 0.15s',
          }}
        >
          <div
            style={{
              background: 'var(--color-secondary)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
            }}
          >
            {/* Palette search header */}
            <div
              style={{
                padding: '14px 20px',
                borderBottom: '1px solid var(--color-border-subtle)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: 'rgba(15,23,42,0.7)',
              }}
            >
              {/* Window dots */}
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
              <div
                style={{
                  flex: 1,
                  background: 'rgba(15,23,42,0.6)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: '6px',
                  padding: '7px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{ color: 'var(--color-text-faint)', fontSize: '0.8125rem' }}>⌘</span>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    color: 'var(--color-text-faint)',
                    fontStyle: 'italic',
                  }}
                >
                  What do you want to do?
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.6875rem',
                  color: 'var(--color-text-faint)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: '4px',
                  padding: '2px 6px',
                }}
              >
                ESC
              </span>
            </div>

            {/* Category label */}
            <div
              style={{
                padding: '10px 20px 6px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-text-faint)',
              }}
            >
              Suggested actions
            </div>

            {/* Command rows */}
            {cta.commands.map((command, i) => (
              <CommandRow
                key={command.id}
                command={command}
                index={i}
                isOpen={openCommand === command.id}
                onToggle={() => toggle(command.id)}
              />
            ))}
          </div>

          {/* Footer */}
          <div
            style={{
              marginTop: '32px',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--color-text-muted)',
              }}
            >
              {cta.footer.asyncNote}
            </span>
            <a
              href={`mailto:${brand.contactEmail}`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                color: 'var(--color-accent)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                borderBottom: '1px solid transparent',
                transition: 'border-color 0.15s',
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor =
                  'var(--color-accent)')
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.borderBottomColor = 'transparent')
              }
            >
              <Mail size={13} />
              {cta.footer.email}
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .palette-form-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
