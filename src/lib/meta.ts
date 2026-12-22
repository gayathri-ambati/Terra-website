// import { useEffect } from 'react';
// import { useLocation } from 'react-router-dom';

// export const DOC_TITLES: Record<string, string> = {
//   '/': 'Terra Eco — Engineering a Sustainable Future',
//   '/about': 'About Terra — Terra Eco',
//   '/impact': 'Our Impact — Terra Eco',
//   '/solutions': 'Solutions — Terra Eco',
//   '/energy-engineering': 'Energy & Engineering — Terra Eco',
//   '/agriculture': 'Agriculture & TRANSFORM — Terra Eco',
//   '/projects': 'Projects & Case Studies — Terra Eco',
//   '/insights': 'Insights — Terra Eco',
//   '/contact': 'Contact — Terra Eco',
// };

// const META_DESCRIPTIONS: Record<string, string> = {
//   '/about': 'The Terra Eco story — from Coimbatore energy services to a multi-vertical sustainability enterprise.',
//   '/impact': 'Verified achievements: energy saved, emissions avoided, farmers supported, communities reached.',
//   '/solutions': 'Energy efficiency, clean energy, IBMS, automation, prefab structures and sustainability management.',
//   '/projects': 'Case studies from Terra Eco — challenges, solutions and measurable results.',
//   '/agriculture': 'The TRANSFORM programme — building farmer capacity, FPOs and rural infrastructure.',
//   '/insights': 'Field notes and perspectives on energy, engineering, agriculture and sustainability.',
//   '/contact': 'Start a conversation with Terra Eco — enquiries and partnerships.',
// };

// export function usePageMeta(pathname: string) {
//   useEffect(() => {
//     document.title = DOC_TITLES[pathname] ?? 'Terra Eco';
//     const desc = META_DESCRIPTIONS[pathname];
//     if (desc) {
//       let tag = document.querySelector('meta[name="description"]');
//       if (!tag) {
//         tag = document.createElement('meta');
//         tag.setAttribute('name', 'description');
//         document.head.appendChild(tag);
//       }
//       tag.setAttribute('content', desc);
//     }
//   }, [pathname]);
// }

// export function useScrollTopOnNav() {
//   const { pathname } = useLocation();
//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: 'auto' });
//   }, [pathname]);
// }




import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const DOC_TITLES: Record<string, string> = {
  '/': 'Terra Eco — Engineering a Sustainable Future',
  '/about': 'About Terra — Terra Eco',
  '/impact': 'Our Impact — Terra Eco',
  '/solutions': 'Solutions — Terra Eco',
  '/energy-engineering': 'Energy & Engineering — Terra Eco',
  '/agriculture': 'Agriculture & TRANSFORM — Terra Eco',
  '/projects': 'Projects & Case Studies — Terra Eco',
  '/insights': 'Insights — Terra Eco',
  '/contact': 'Contact — Terra Eco',

  // ─────────────── Service pages ───────────────
  '/services/renewable-energy':
    'Captive & Group Captive Renewable Energy — Terra Eco',
  '/services/waste-heat-recovery':
    'Waste Heat Recovery (WHR) Systems — Terra Eco',
  '/services/industrial-heat-pumps':
    'Industrial Heat Pumps (Heating & Cooling) — Terra Eco',
  '/services/hvac-optimization':
    'Advanced HVAC & Utility Optimization — Terra Eco',
  '/services/smart-digital':
    'IBMS & AI-Integrated Smart Digital Solutions — Terra Eco',
  '/services/esg-consulting':
    'Sustainability Management & ESG Consulting — Terra Eco',
};

const META_DESCRIPTIONS: Record<string, string> = {
  '/about':
    'The Terra Eco story — from Coimbatore energy services to a multi-vertical sustainability enterprise.',
  '/impact':
    'Verified achievements: energy saved, emissions avoided, farmers supported, communities reached.',
  '/solutions':
    'Energy efficiency, clean energy, IBMS, automation, prefab structures and sustainability management.',
  '/projects':
    'Case studies from Terra Eco — challenges, solutions and measurable results.',
  '/agriculture':
    'The TRANSFORM programme — building farmer capacity, FPOs and rural infrastructure.',
  '/insights':
    'Field notes and perspectives on energy, engineering, agriculture and sustainability.',
  '/contact':
    'Start a conversation with Terra Eco — enquiries and partnerships.',

  // ─────────────── Service pages ───────────────
  '/services/renewable-energy':
    'Clean, reliable power at predictable tariffs. Captive and Group Captive solar, wind-solar hybrid, and open-access advisory for high-load industrial consumers.',
  '/services/waste-heat-recovery':
    'Turn lost industrial heat into free usable energy. Custom WHR from boilers, compressors, DG sets and furnaces with 12–24 month paybacks.',
  '/services/industrial-heat-pumps':
    'High-COP industrial heat pumps that deliver process heat and chilled water simultaneously — cutting thermal energy costs by up to 60%.',
  '/services/hvac-optimization':
    '2-stage evaporative cooling, Novenco Zerax fans, Chiller Management Systems, Energy Valves and VAVs — 20–45% HVAC power reduction.',
  '/services/smart-digital':
    'IBMS and AI-driven industrial analytics that monitor, predict and optimize utility performance in real time.',
  '/services/esg-consulting':
    'ISO 50001, Scope 1–3 carbon footprinting, EIA/EMP and Social Impact Assessments — engineered for audit-ready ESG compliance.',
};

export function usePageMeta(pathname: string) {
  useEffect(() => {
    document.title = DOC_TITLES[pathname] ?? 'Terra Eco';
    const desc = META_DESCRIPTIONS[pathname];
    if (desc) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', desc);
    }
  }, [pathname]);
}

export function useScrollTopOnNav() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
}