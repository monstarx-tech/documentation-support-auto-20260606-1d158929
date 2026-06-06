/**
 * Pathline Docs Studio — Design System Tokens
 * All tokens are nested; no duplicate property names within any single object.
 */

export const designSystem = {
  colors: {
    background: '#0F172A',
    text: '#E5E7EB',
    accent: '#38BDF8',
    secondary: '#1E293B',
    border: {
      subtle: 'rgba(229, 231, 235, 0.08)',
      accent: 'rgba(56, 189, 248, 0.15)',
    },
    muted: {
      text: 'rgba(229, 231, 235, 0.55)',
      faint: 'rgba(229, 231, 235, 0.35)',
      accentDim: 'rgba(56, 189, 248, 0.12)',
    },
  },

  fonts: {
    display: "'Fraunces', serif",
    body: "'IBM Plex Sans', sans-serif",
    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },

  fontSizes: {
    xs: '0.6875rem',    // 11px — doc labels, micro-typography
    sm: '0.8125rem',    // 13px — captions, doc notes
    base: '0.9375rem',  // 15px — body copy
    md: '1.0625rem',    // 17px — lead text
    lg: '1.25rem',      // 20px — card headings
    xl: '1.5rem',       // 24px — section subheadings
    '2xl': '2rem',      // 32px — section headings
    '3xl': '2.75rem',   // 44px — hero subheadline
    '4xl': '3.5rem',    // 56px — hero headline
    metric: '4rem',     // 64px — large metric display
  },

  spacing: {
    scale: {
      xs: '8px',
      sm: '16px',
      md: '24px',
      lg: '32px',
      xl: '48px',
      '2xl': '64px',
      '3xl': '80px',
      '4xl': '96px',
    },
    section: {
      desktop: '96px 0',
      tablet: '64px 0',
      mobile: '40px 0',
    },
    gutter: {
      column: '32px',
      card: '24px',
    },
    maxContent: '1280px',
  },

  radii: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    pill: '999px',
  },

  shadows: {
    card: '0 4px 24px rgba(0,0,0,0.25)',
    cardHover: '0 8px 32px rgba(0,0,0,0.35)',
    accent: '0 0 0 2px rgba(56,189,248,0.4)',
  },

  transitions: {
    fast: '0.15s ease',
    base: '0.2s ease',
    slow: '0.35s cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export type DesignSystem = typeof designSystem;
