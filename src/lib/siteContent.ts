/**
 * Pathline Docs Studio — Site Content
 * Single source of truth for all copy, images, and structured data.
 */

export const siteContent = {
  brand: {
    name: 'Pathline Docs Studio',
    tagline: 'From scattered notes to a navigable doc universe.',
    description:
      'Pathline Docs Studio is a boutique documentation experience partner for API-first and developer tooling companies. We audit, architect, write, and design documentation systems that reduce support tickets, accelerate onboarding, and feel native to your product.',
    location: 'Remote-first, headquartered in Austin, Texas',
    contactEmail: 'hello@pathlinedocs.studio',
    audience: 'For API-first and developer tooling products',
  },

  nav: {
    links: [
      { label: 'Process',  href: '#process'  },
      { label: 'Work',     href: '#work'      },
      { label: 'Services', href: '#services'  },
      { label: 'Support',  href: '#support'   },
      { label: 'Start',    href: '#start'     },
    ],
    cta: { label: 'Book a review', href: '#start' },
  },

  hero: {
    eyebrow: 'Documentation experience studio',
    headline: "Your product ships fast. Your docs can't lag behind.",
    subheadline:
      'Pathline Docs Studio redesigns and maintains developer-facing documentation so your customers ship integrations faster and your support team gets their weekends back.',
    primaryCta: { label: 'Book a documentation review', href: '#start' },
    secondaryCta: { label: 'Browse project index', href: '#work' },
    audience: 'For API-first and developer tooling products',
    storyboard: [
      {
        label: 'After',
        caption: 'Clean, navigable API reference',
        image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
        alt: 'Clean developer documentation website with clear navigation and API reference',
      },
      {
        label: 'Mapping',
        caption: 'Information architecture diagram',
        image: 'https://images.pexels.com/photos/7014337/pexels-photo-7014337.jpeg?auto=compress&cs=tinysrgb&w=900',
        alt: 'UX sitemap whiteboard showing documentation information architecture diagram',
      },
      {
        label: 'Before',
        caption: 'Fragmented, hard-to-navigate docs',
        image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=900&q=80',
        alt: 'Overwhelming messy code editor with multiple browser windows showing documentation fragmentation',
      },
    ],
  },

  process: {
    sectionLabel: '\u00a7 01 \u2014 Process',
    heading: 'A clear path from chaos to confidence.',
    subheading:
      'Three deliberate phases that move your documentation from liability to competitive advantage.',
    phases: [
      {
        step: '01',
        title: 'Audit',
        icon: 'search',
        summary: 'We inventory your entire documentation estate.',
        detail:
          "A rigorous qualitative review of existing docs cross-referenced with support ticket themes, product complexity, and user journey gaps. You get a detailed report mapping what exists, what's missing, and what's creating friction.",
        outcome: 'Support load reduced',
        image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=700',
        imageAlt: 'Team reviewing analytics dashboard on laptop showing customer support metrics',
        bullets: [
          'Full content inventory with gap analysis',
          'Support ticket theme mapping',
          'Readability and findability scoring',
        ],
        cta: { label: 'See a sample audit report', href: '#work' },
      },
      {
        step: '02',
        title: 'Architecture',
        icon: 'git-branch',
        summary: 'We design the information structure your users need.',
        detail:
          'Navigation hierarchies, URL schemes, content templates, labeling systems, and style guidelines tailored to how developers actually think. We also establish a voice guide and component library for documentation.',
        outcome: 'Onboarding shortened',
        image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=700',
        imageAlt: 'UX workshop with wireframe sitemap and post-it notes showing user flow planning',
        bullets: [
          'Information architecture and navigation design',
          'Voice & style guidelines',
          'Reusable content templates',
        ],
        cta: { label: 'View architecture examples', href: '#work' },
      },
      {
        step: '03',
        title: 'Ongoing Support',
        icon: 'calendar',
        summary: 'We maintain docs in sync with your roadmap.',
        detail:
          'Monthly or quarterly docs sprints aligned to your release calendar. Versioning strategy, deprecation notices, and proactive gap-filling so your docs never fall behind product velocity again.',
        outcome: 'Docs stay current',
        image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=700',
        imageAlt: 'Remote collaboration team on video call reviewing project planning calendar and kanban board',
        bullets: [
          'Release-aligned docs sprints',
          'Versioning and deprecation strategy',
          'Monthly analytics and gap reviews',
        ],
        cta: { label: 'Learn about retainers', href: '#support' },
      },
    ],
  },

  gallery: {
    sectionLabel: '\u00a7 02 \u2014 Project Index',
    heading: 'Selected documentation work.',
    subheading:
      "A curated index of documentation systems we've redesigned, rebuilt, and maintained.",
    projects: [
      {
        id: 'synclane',
        name: 'Synclane API',
        type: 'Payments API',
        description:
          'Redesigned the entire developer onboarding flow and API reference. Integration time dropped from 4 days to under 6 hours after launch.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Laptop screen showing clean API reference documentation with side navigation for payments platform',
        tags: ['API Docs', 'Onboarding', 'Reference'],
        outcome: '~85% reduction in onboarding time',
      },
      {
        id: 'helioci',
        name: 'HelioCI',
        type: 'CI/CD Platform',
        description:
          'Restructured troubleshooting and error-code documentation for a CI/CD platform. On-call pages from docs gaps dropped by 40% in three months.',
        image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Dark theme developer documentation showing CI pipeline troubleshooting steps and error codes',
        tags: ['Troubleshooting', 'DevOps', 'Error Docs'],
        outcome: '40% fewer on-call pages',
      },
      {
        id: 'glacierdb',
        name: 'GlacierDB',
        type: 'Database Product',
        description:
          'Built versioned documentation architecture from scratch for a major 2.0 release, including migration guides and a content ops playbook.',
        image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
        imageAlt: 'Whiteboard with Figma-style site map showing GlacierDB documentation architecture planning',
        tags: ['Versioning', 'Migration', 'Architecture'],
        outcome: 'Zero doc debt at 2.0 launch',
      },
      {
        id: 'signalmesh',
        name: 'SignalMesh',
        type: 'Webhook Platform',
        description:
          'Rewrote quickstart guides and added a comprehensive search-optimized knowledge base. Support tickets related to webhooks fell 38% in 6 months.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
        imageAlt: 'Close-up of search bar and results in a developer knowledge base UI for webhook documentation',
        tags: ['Knowledge Base', 'Search', 'Quickstart'],
        outcome: '38% fewer webhook support tickets',
      },
    ],
  },

  services: {
    sectionLabel: '\u00a7 03 \u2014 Services',
    heading: 'What we do.',
    subheading:
      'Modular services that combine into a complete documentation practice.',
    items: [
      {
        id: 'audit',
        title: 'Documentation Audit',
        icon: 'search',
        description:
          'A thorough review of your existing documentation with actionable recommendations.',
        deliverables: [
          'Content inventory spreadsheet',
          'Gap and friction analysis report',
          'Prioritized improvement roadmap',
        ],
        ideal: 'Teams inheriting legacy docs or launching a new product.',
      },
      {
        id: 'architecture',
        title: 'Information Architecture',
        icon: 'git-branch',
        description:
          'Navigation, taxonomy, and structure designed for how developers actually think.',
        deliverables: [
          'Sitemap and navigation design',
          'URL and labeling scheme',
          'Content type templates',
        ],
        ideal: 'Pre-launch or major restructure projects.',
      },
      {
        id: 'writing',
        title: 'Technical Writing',
        icon: 'pen-tool',
        description:
          'Clear, accurate, developer-friendly prose for guides, references, and tutorials.',
        deliverables: [
          'API reference documentation',
          'Getting-started and quickstart guides',
          'Conceptual and tutorial content',
        ],
        ideal: 'Engineering teams that ship faster than they can write.',
      },
      {
        id: 'retainer',
        title: 'Docs Retainer',
        icon: 'calendar',
        description:
          'Ongoing documentation maintenance aligned to your release cadence.',
        deliverables: [
          'Monthly or quarterly docs sprints',
          'Changelog and deprecation notices',
          'Quarterly gap review and analytics report',
        ],
        ideal: 'Companies shipping continuously who need docs that keep pace.',
      },
    ],
  },

  support: {
    sectionLabel: '\u00a7 04 \u2014 Support Tiers',
    heading: 'Choose your coverage.',
    subheading:
      'Flexible retainer tiers that scale with your team and release velocity.',
    tiers: [
      {
        id: 'starter',
        name: 'Starter',
        price: '$2,400',
        cadence: '/month',
        description: 'Light-touch maintenance for stable products.',
        features: [
          '1 docs sprint per month',
          'Up to 8 pages updated or written',
          'Monthly analytics review',
          'Email support',
        ],
        cta: { label: 'Get started', href: '#start' },
        highlight: false,
      },
      {
        id: 'growth',
        name: 'Growth',
        price: '$4,800',
        cadence: '/month',
        description: 'Active coverage for teams shipping every two weeks.',
        features: [
          '2 docs sprints per month',
          'Up to 20 pages updated or written',
          'Bi-weekly sync call',
          'Versioning and deprecation support',
          'Priority Slack channel',
        ],
        cta: { label: 'Most popular \u2014 get started', href: '#start' },
        highlight: true,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 'Custom',
        cadence: '',
        description: 'Full-spectrum docs partnership for high-velocity teams.',
        features: [
          'Unlimited sprints and pages',
          'Dedicated docs lead',
          'Weekly sync and roadmap review',
          'Localization coordination',
          'Custom tooling and integrations',
        ],
        cta: { label: 'Contact us', href: '#start' },
        highlight: false,
      },
    ],
  },

  start: {
    sectionLabel: '\u00a7 05 \u2014 Start',
    heading: 'Book a documentation review.',
    subheading:
      "Tell us about your docs and we'll come back with an honest assessment and a clear next step.",
    fields: [
      { id: 'name', label: 'Your name', type: 'text', placeholder: 'Jane Smith' },
      { id: 'email', label: 'Work email', type: 'email', placeholder: 'jane@company.com' },
      { id: 'url', label: 'Docs URL (if public)', type: 'url', placeholder: 'https://docs.yourproduct.com' },
      { id: 'message', label: 'What\'s the biggest docs pain right now?', type: 'textarea', placeholder: 'e.g. Our API reference is outdated and support tickets keep asking the same questions...' },
    ],
    submitLabel: 'Request a free review',
    successMessage: "Thanks! We'll be in touch within one business day.",
  },

  footer: {
    tagline: 'Documentation that moves as fast as your product.',
    links: [
      { label: 'Process', href: '#process' },
      { label: 'Work', href: '#work' },
      { label: 'Services', href: '#services' },
      { label: 'Support', href: '#support' },
      { label: 'Start', href: '#start' },
    ],
    legal: '\u00a9 2025 Pathline Docs Studio. All rights reserved.',
  },
};
