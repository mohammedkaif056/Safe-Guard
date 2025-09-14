import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import AppScreen from '../tourist-mobile-experience/components/AppScreen';
import PhoneMockup from '../tourist-mobile-experience/components/PhoneMockup';
import SystemArchitecture from './components/SystemArchitecture';
import InteractiveFeatures from './components/InteractiveFeatures';
import SocialProof from './components/SocialProof';

const InteractiveDemoLanding = () => {
  return (
    <>
      <Helmet>
        <title>SafeGuard Tourist - Interactive Demo | AI-Powered Tourist Safety Platform</title>
        <meta name="description" content="Experience SafeGuard Tourist's revolutionary AI-powered safety ecosystem through interactive demos. Test panic buttons, geo-fencing, and blockchain identity features." />
        <meta name="keywords" content="tourist safety, AI monitoring, government dashboard, emergency response, blockchain identity, geo-fencing" />
        <meta property="og:title" content="SafeGuard Tourist - Interactive Demo" />
        <meta property="og:description" content="Revolutionary AI-powered tourist safety monitoring system. Smart Safety, Pure Software." />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Video background only inside HeroSection */}
          <HeroSection />
          {/* Animated background wrapper for rest of page */}
          <div className="animated-gradient-bg">
            {/* Appended Mobile App Hero (moved out of HeroSection to avoid video overlay) */}
            <section className="py-16 px-6 relative overflow-hidden">
              {/* Background bubbles */}
              <div className="bubble-layer">
                <div className="bubble" style={{ left: '10%' }} />
                <div className="bubble b2" />
                <div className="bubble b3" />
                <div className="bubble b4" />
                <div className="bubble b5" />
              </div>
              {/* Bus track */}
              <div className="bus-track">
                <div className="bus" />
              </div>
              <div className="max-w-7xl mx-auto relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      <span className="mr-2">📱</span>
                      Mobile App Experience
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-foreground leading-tight">
                      Your Personal
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary block">Safety Guardian</span>
                      in Your Pocket
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-xl">
                      Experience the app—from one-touch emergency response to AI-powered safety recommendations.
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-end">
                    <PhoneMockup
                      currentScreen={<AppScreen screenType={'home'} onNavigate={() => {}} onEmergency={() => {}} />}
                      isEmergencyActive={false}
                      demoVideoSrc={"https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"}
                    />
                  </div>
                </div>
              </div>
            </section>

            <SystemArchitecture />
          </div>
          <InteractiveFeatures />
          <SocialProof />
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">SG</span>
                  </div>
                  <span className="font-bold text-foreground">SafeGuard Tourist</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  AI-powered tourist safety monitoring for the digital age.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-4">Platform</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>AI System Architecture</div>
                  <div>Government Dashboard</div>
                  <div>Mobile Experience</div>
                  <div>API Documentation</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-4">Solutions</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Emergency Response</div>
                  <div>Geo-fencing</div>
                  <div>Blockchain Identity</div>
                  <div>Multilingual Support</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-foreground mb-4">Support</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Privacy Center</div>
                  <div>Compliance</div>
                  <div>Safety Hub</div>
                  <div>Contact Us</div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} SafeGuard Tourist. All rights reserved.
              </div>
              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <div className="text-sm text-muted-foreground">
                  DPDP Compliant • GDPR Certified • ISO 27001
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default InteractiveDemoLanding;