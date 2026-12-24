// import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
// import { Nav } from '@/components/Nav';
// import { Footer } from '@/components/Footer';
// import { HomePage } from '@/pages/Home';
// import { AboutPage } from '@/pages/About';
// import ImpactPage from '@/pages/Impact';
// import { EnergyPage } from '@/pages/EnergyEngineering';
// import { AgriculturePage } from '@/pages/Agriculture';
// import { ProjectsPage } from '@/pages/Projects';
// import { CaseStudyPage } from '@/pages/CaseStudy';
// import InsightsPage from '@/pages/Insights';
// import { ContactPage } from '@/pages/Contact';
// import { usePageMeta, useScrollTopOnNav } from '@/lib/meta';
// import WhatsAppButton from '@/WhatsAppButton';
// import PrivacyPolicy from './pages/PrivacyPolicy';
// import TermsAndConditions from './pages/TermsAndConditions';
// import Solutions from './pages/NewSolutions';
// import TerraEcoPortfolio from './pages/TerraEcoPortfolio';

// import EnergyEfficiencyPage from './pages/solutions/EnergyEfficiencyPage';
// import BuildingManagementPage from './pages/solutions/BuildingManagementPage';
// import DigitalAutomationPage from './pages/solutions/DigitalAutomationPage';
// import PrefabStructuresPage from './pages/solutions/PrefabStructuresPage';
// import PressComponentsPage from './pages/solutions/PressComponentsPage';
// import SolarWindPage from './pages/solutions/SolarWindPage';
// import EnergyAuditsPage from './pages/solutions/EnergyAuditsPage';
// import SustainabilityPage from './pages/solutions/SustainabilityPage';
// import VoiceAgent from "@/components/VoiceAgent/VoiceAgent";

// import AdminLogin from "./pages/admin/AdminLogin";
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import RenewableEnergyPage from './pages/Services/renewable-energy';


// function Shell() {
//   const { pathname } = useLocation();
//   usePageMeta(pathname);
//   useScrollTopOnNav();

//   const isAdmin = pathname.startsWith("/admin");

//   if (isAdmin) {
//     return (
//       <Routes>
//         <Route path="/admin/login" element={<AdminLogin />} />
//         <Route path="/admin/dashboard" element={<AdminDashboard />} />
//         <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
//         <Route path="*" element={<Navigate to="/admin/login" replace />} />
//       </Routes>
//     );
//   }

//   return (
//     <div className="flex min-h-screen flex-col">
//       <Nav />
//       <div className="flex-1">
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/about" element={<AboutPage />} />
//           <Route path="/impact" element={<ImpactPage />} />

//           {/* Solutions: overview + one page per solution */}
//           <Route path="/solutions" element={<Solutions />} />
//           <Route path="/solutions/energy-efficiency" element={<EnergyEfficiencyPage />} />
//           <Route path="/solutions/integrated-building-management" element={<BuildingManagementPage />} />
//           <Route path="/solutions/digital-solutions-automation" element={<DigitalAutomationPage />} />
//           <Route path="/solutions/pre-fabricated-structures" element={<PrefabStructuresPage />} />
//           <Route path="/solutions/press-components" element={<PressComponentsPage />} />
//           <Route path="/solutions/solar-wind-power" element={<SolarWindPage />} />
//           <Route path="/solutions/energy-audits" element={<EnergyAuditsPage />} />
//           <Route path="/solutions/sustainability-management" element={<SustainabilityPage />} />
//           <Route path="/newsolution" element={<Navigate to="/solutions" replace />} />

//           <Route path="/energy-engineering" element={<EnergyPage />} />
//           <Route path="/agriculture" element={<AgriculturePage />} />
//           <Route path="/projects" element={<ProjectsPage />} />
//           <Route path="/projects/:slug" element={<CaseStudyPage />} />
//           <Route path="/insights" element={<InsightsPage />} />
//           <Route path="/contact" element={<ContactPage />} />
//           <Route path="/portfolio" element={<TerraEcoPortfolio />} />
//           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//           <Route path="/terms-of-service" element={<TermsAndConditions />} />

         

//           {/* Admin fallback (also handled by isAdmin block above) */}
//           <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
//           <Route path="/admin/*" element={<Navigate to="/admin/login" replace />} />

//           <Route path="*" element={<HomePage />} />
//         </Routes>
//       </div>
//       <Footer />
//       <WhatsAppButton />
//       {/* <VoiceAgent /> */}
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Shell />
//     </BrowserRouter>
//   );
// }




// import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
// import { Nav } from '@/components/Nav';
// import { Footer } from '@/components/Footer';
// import { HomePage } from '@/pages/Home';
// import { AboutPage } from '@/pages/About';
// import ImpactPage from '@/pages/Impact';
// import { EnergyPage } from '@/pages/EnergyEngineering';
// import { AgriculturePage } from '@/pages/Agriculture';
// import { ProjectsPage } from '@/pages/Projects';
// import { CaseStudyPage } from '@/pages/CaseStudy';
// import InsightsPage from '@/pages/Insights';
// import { ContactPage } from '@/pages/Contact';
// import { usePageMeta, useScrollTopOnNav } from '@/lib/meta';
// import WhatsAppButton from '@/WhatsAppButton';
// import PrivacyPolicy from './pages/PrivacyPolicy';
// import TermsAndConditions from './pages/TermsAndConditions';
// import Solutions from './pages/NewSolutions';
// import TerraEcoPortfolio from './pages/TerraEcoPortfolio';

// import EnergyEfficiencyPage from './pages/solutions/EnergyEfficiencyPage';
// import BuildingManagementPage from './pages/solutions/BuildingManagementPage';
// import DigitalAutomationPage from './pages/solutions/DigitalAutomationPage';
// import PrefabStructuresPage from './pages/solutions/PrefabStructuresPage';
// import PressComponentsPage from './pages/solutions/PressComponentsPage';
// import SolarWindPage from './pages/solutions/SolarWindPage';
// import EnergyAuditsPage from './pages/solutions/EnergyAuditsPage';
// import SustainabilityPage from './pages/solutions/SustainabilityPage';
// import VoiceAgent from "@/components/VoiceAgent/VoiceAgent";

// import AdminLogin from "./pages/admin/AdminLogin";
// import AdminDashboard from "./pages/admin/AdminDashboard";

// /* ─────────────── ✨ NEW SERVICE IMPORTS ─────────────── */
// import RenewableEnergyPage     from './pages/Services/renewable-energy';
// import WasteHeatRecoveryPage   from './pages/Services/waste-heat-recovery';
// import IndustrialHeatPumpsPage from './pages/Services/industrial-heat-pumps';
// import HvacOptimizationPage    from './pages/Services/hvac-optimization';
// import SmartDigitalPage        from './pages/Services/smart-digital';
// import EsgConsultingPage       from './pages/Services/sg-consulting';
// /* ───────────────────────────────────────────────────── */

// function Shell() {
//   const { pathname } = useLocation();
//   usePageMeta(pathname);
//   useScrollTopOnNav();

//   const isAdmin = pathname.startsWith("/admin");

//   if (isAdmin) {
//     return (
//       <Routes>
//         <Route path="/admin/login" element={<AdminLogin />} />
//         <Route path="/admin/dashboard" element={<AdminDashboard />} />
//         <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
//         <Route path="*" element={<Navigate to="/admin/login" replace />} />
//       </Routes>
//     );
//   }

//   return (
//     <div className="flex min-h-screen flex-col">
//       <Nav />
//       <div className="flex-1">
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/about" element={<AboutPage />} />
//           <Route path="/impact" element={<ImpactPage />} />

//           {/* Solutions: overview + one page per solution */}
//           <Route path="/solutions" element={<Solutions />} />
//           <Route path="/solutions/energy-efficiency" element={<EnergyEfficiencyPage />} />
//           <Route path="/solutions/integrated-building-management" element={<BuildingManagementPage />} />
//           <Route path="/solutions/digital-solutions-automation" element={<DigitalAutomationPage />} />
//           <Route path="/solutions/pre-fabricated-structures" element={<PrefabStructuresPage />} />
//           <Route path="/solutions/press-components" element={<PressComponentsPage />} />
//           <Route path="/solutions/solar-wind-power" element={<SolarWindPage />} />
//           <Route path="/solutions/energy-audits" element={<EnergyAuditsPage />} />
//           <Route path="/solutions/sustainability-management" element={<SustainabilityPage />} />
//           <Route path="/newsolution" element={<Navigate to="/solutions" replace />} />

//           {/* ────────── ✨ NEW SERVICE ROUTES ────────── */}
//           <Route path="/services/renewable-energy"       element={<RenewableEnergyPage />} />
//           <Route path="/services/waste-heat-recovery"    element={<WasteHeatRecoveryPage />} />
//           <Route path="/services/industrial-heat-pumps"  element={<IndustrialHeatPumpsPage />} />
//           <Route path="/services/hvac-optimization"      element={<HvacOptimizationPage />} />
//           <Route path="/services/smart-digital"          element={<SmartDigitalPage />} />
//           <Route path="/services/esg-consulting"         element={<EsgConsultingPage />} />
//           {/* ─────────────────────────────────────────── */}

//           <Route path="/energy-engineering" element={<EnergyPage />} />
//           <Route path="/agriculture" element={<AgriculturePage />} />
//           <Route path="/projects" element={<ProjectsPage />} />
//           <Route path="/projects/:slug" element={<CaseStudyPage />} />
//           <Route path="/insights" element={<InsightsPage />} />
//           <Route path="/contact" element={<ContactPage />} />
//           <Route path="/portfolio" element={<TerraEcoPortfolio />} />
//           <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//           <Route path="/terms-of-service" element={<TermsAndConditions />} />

//           {/* Admin fallback (also handled by isAdmin block above) */}
//           <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
//           <Route path="/admin/*" element={<Navigate to="/admin/login" replace />} />

//           <Route path="*" element={<HomePage />} />
//         </Routes>
//       </div>
//       <Footer />
//       <WhatsAppButton />
//       {/* <VoiceAgent /> */}
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Shell />
//     </BrowserRouter>
//   );
// }



import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/Home';
import { AboutPage } from '@/pages/About';
import ImpactPage from '@/pages/Impact';
import { EnergyPage } from '@/pages/EnergyEngineering';
import  AgriculturePage  from '@/pages/Services/Agriculture';
import { ProjectsPage } from '@/pages/Projects';
import { CaseStudyPage } from '@/pages/CaseStudy';
import InsightsPage from '@/pages/Insights';
import { ContactPage } from '@/pages/Contact';
import { usePageMeta, useScrollTopOnNav } from '@/lib/meta';
import WhatsAppButton from '@/WhatsAppButton';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import Solutions from './pages/NewSolutions';
import TerraEcoPortfolio from './pages/TerraEcoPortfolio';

/* ─────────────── ✨ NEW COMPANY PAGES ─────────────── */
import { OurPeoplePage } from './pages/Ourpeople';
import { CareersPage } from './pages/Careers';
/* ───────────────────────────────────────────────────── */

import EnergyEfficiencyPage from './pages/solutions/EnergyEfficiencyPage';
import BuildingManagementPage from './pages/solutions/BuildingManagementPage';
import DigitalAutomationPage from './pages/solutions/DigitalAutomationPage';
import PrefabStructuresPage from './pages/solutions/PrefabStructuresPage';
import PressComponentsPage from './pages/solutions/PressComponentsPage';
import SolarWindPage from './pages/solutions/SolarWindPage';
import EnergyAuditsPage from './pages/solutions/EnergyAuditsPage';
import SustainabilityPage from './pages/solutions/SustainabilityPage';
import VoiceAgent from "@/components/VoiceAgent/VoiceAgent";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

/* ─────────────── ✨ NEW SERVICE IMPORTS ─────────────── */
import RenewableEnergyPage     from './pages/Services/renewable-energy';
import WasteHeatRecoveryPage   from './pages/Services/waste-heat-recovery';
import IndustrialHeatPumpsPage from './pages/Services/industrial-heat-pumps';
import HvacOptimizationPage    from './pages/Services/hvac-optimization';
import SmartDigitalPage        from './pages/Services/smart-digital';
import EsgConsultingPage       from './pages/Services/sg-consulting';

import { ClientStoriesPage } from './pages/ClientStories';
import CaseStudies from './pages/CaseStudies';
import CaseStudyDetail from './pages/CaseStudyDetail';
import CaseStudyDetailPage from './pages/CaseStudyDetail';
/* ───────────────────────────────────────────────────── */

function Shell() {
  const { pathname } = useLocation();
  usePageMeta(pathname);
  useScrollTopOnNav();

  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Company: About us / Our People / Careers */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/our-people" element={<OurPeoplePage />} />
          <Route path="/careers" element={<CareersPage />} />

          <Route path="/impact" element={<ImpactPage />} />

          {/* Solutions: overview + one page per solution */}
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/energy-efficiency" element={<EnergyEfficiencyPage />} />
          <Route path="/solutions/integrated-building-management" element={<BuildingManagementPage />} />
          <Route path="/solutions/digital-solutions-automation" element={<DigitalAutomationPage />} />
          <Route path="/solutions/pre-fabricated-structures" element={<PrefabStructuresPage />} />
          <Route path="/solutions/press-components" element={<PressComponentsPage />} />
          <Route path="/solutions/solar-wind-power" element={<SolarWindPage />} />
          <Route path="/solutions/energy-audits" element={<EnergyAuditsPage />} />
          <Route path="/solutions/sustainability-management" element={<SustainabilityPage />} />
          <Route path="/newsolution" element={<Navigate to="/solutions" replace />} />

          {/* ────────── ✨ NEW SERVICE ROUTES ────────── */}
          <Route path="/services/renewable-energy"       element={<RenewableEnergyPage />} />
          <Route path="/services/waste-heat-recovery"    element={<WasteHeatRecoveryPage />} />
          <Route path="/services/industrial-heat-pumps"  element={<IndustrialHeatPumpsPage />} />
          <Route path="/services/hvac-optimization"      element={<HvacOptimizationPage />} />
          <Route path="/services/smart-digital"          element={<SmartDigitalPage />} />
          <Route path="/services/esg-consulting"         element={<EsgConsultingPage />} />
          <Route path="/services/agriculture"         element={<AgriculturePage />} />
         
          {/* ─────────────────────────────────────────── */}

          <Route path="/energy-engineering" element={<EnergyPage />} />
          {/* <Route path="/agriculture" element={<AgriculturePage />} /> */}
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/portfolio" element={<TerraEcoPortfolio />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsAndConditions />} />
          <Route path="/case-study" element={<CaseStudies />} />
          <Route path="/case-studies/:slug"element={<CaseStudyDetailPage />} />
          <Route path="/client-stories" element={<ClientStoriesPage />} />


          {/* Admin fallback (also handled by isAdmin block above) */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/*" element={<Navigate to="/admin/login" replace />} />

          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
      <WhatsAppButton />
      {/* <VoiceAgent /> */}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}