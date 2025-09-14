import React from 'react';
import Header from '../../components/ui/Header';
import PrivacyHeroSection from './components/PrivacyHeroSection';
import ComplianceFramework from './components/ComplianceFramework';
import PrivacyControls from './components/PrivacyControls';
import SecurityArchitecture from './components/SecurityArchitecture';
import TransparencyMetrics from './components/TransparencyMetrics';
import TechnicalDocumentation from './components/TechnicalDocumentation';
import CertificationDisplay from './components/CertificationDisplay';

const PrivacyComplianceCenter = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <main className="pt-16">
        <PrivacyHeroSection />
        <ComplianceFramework />
        <PrivacyControls />
        <SecurityArchitecture />
        <TransparencyMetrics />
        <TechnicalDocumentation />
        <CertificationDisplay />
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">SafeGuard Tourist</div>
                  <div className="text-sm text-muted-foreground">Privacy-First Safety Technology</div>
                </div>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                Revolutionizing tourist safety through AI-powered monitoring while maintaining the highest standards of privacy protection and regulatory compliance.
              </p>
              <div className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} SafeGuard Tourist. All rights reserved.
              </div>
            </div>

            {/* Privacy Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Privacy & Legal</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Cookie Policy</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Data Processing Agreement</a>
              </div>
            </div>

            {/* Compliance */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Compliance</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">GDPR Compliance</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">DPDP Act 2023</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">ISO 27001</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">SOC 2 Type II</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PrivacyComplianceCenter;