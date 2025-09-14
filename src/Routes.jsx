import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import CommunityHub from './pages/community-safety-hub';
import GovernmentDashboardPreview from './pages/government-dashboard-preview';
import AISystemArchitecture from './pages/ai-system-architecture';
import TouristMobileExperience from './pages/tourist-mobile-experience';
import PrivacyComplianceCenter from './pages/privacy-compliance-center';
import InteractiveDemoLanding from './pages/interactive-demo-landing';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Homepage now points to Live Demo */}
        <Route path="/" element={<InteractiveDemoLanding />} />
        <Route path="/community-safety-hub" element={<CommunityHub />} />
        <Route path="/government-dashboard-preview" element={<GovernmentDashboardPreview />} />
        <Route path="/ai-system-architecture" element={<AISystemArchitecture />} />
        <Route path="/tourist-mobile-experience" element={<TouristMobileExperience />} />
        <Route path="/privacy-compliance-center" element={<PrivacyComplianceCenter />} />
        <Route path="/interactive-demo-landing" element={<InteractiveDemoLanding />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
