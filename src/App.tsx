import React from 'react';
import ProblemFramingHero from './components/sections/src-components-sections/problem-framing-hero';
import PathMappingProcess from './components/sections/src-components-sections/path-mapping-process';
import ProjectIndexGallery from './components/sections/src-components-sections/project-index-gallery';
import ServicesAsDocTree from './components/sections/src-components-sections/services-as-doc-tree';
import MetricsAndProof from './components/sections/src-components-sections/metrics-and-proof';
import OngoingSupportPlaybook from './components/sections/src-components-sections/ongoing-support-playbook';
import CommandPaletteCta from './components/sections/src-components-sections/command-palette-cta';
import SiteFooter from './components/sections/src-components-sections/site-footer';

function App() {
  return (
    <div
      style={{
        background: 'var(--color-bg)',
        color: 'var(--color-text)',
        minHeight: '100vh',
      }}
    >
      {/* § 00 — Hero + Nav */}
      <ProblemFramingHero />

      {/* § 01 — Process Walkthrough */}
      <PathMappingProcess />

      {/* § 02 — Project Index Gallery */}
      <ProjectIndexGallery />

      {/* § 03 — Services as Doc Tree */}
      <ServicesAsDocTree />

      {/* § 04 — Metrics & Proof */}
      <MetricsAndProof />

      {/* § 05 — Ongoing Support Playbook */}
      <OngoingSupportPlaybook />

      {/* § 06 — Command Palette CTA */}
      <CommandPaletteCta />

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}

export default App;
