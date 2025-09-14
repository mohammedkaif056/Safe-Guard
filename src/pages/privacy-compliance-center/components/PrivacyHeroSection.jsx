import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PrivacyHeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-primary rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-secondary rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-trust rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center max-w-4xl mx-auto">
          {/* Trust Badge */}
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Shield" size={16} />
            <span>Privacy-First Safety Technology</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-hero font-bold text-foreground mb-6">
            Privacy & Compliance
            <span className="block text-primary">Center</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Building trust through transparent data practices, robust security measures, and comprehensive compliance frameworks that protect tourist privacy while enabling intelligent safety monitoring.
          </p>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                <Icon name="Lock" size={24} color="var(--color-primary)" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">256-bit</div>
              <div className="text-sm text-muted-foreground">End-to-End Encryption</div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-success/10 rounded-lg mx-auto mb-3">
                <Icon name="CheckCircle" size={24} color="var(--color-success)" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">100%</div>
              <div className="text-sm text-muted-foreground">GDPR Compliant</div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="flex items-center justify-center w-12 h-12 bg-secondary/10 rounded-lg mx-auto mb-3">
                <Icon name="Clock" size={24} color="var(--color-secondary)" />
              </div>
              <div className="text-2xl font-bold text-foreground mb-1">&lt;15min</div>
              <div className="text-sm text-muted-foreground">Incident Response</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <Button variant="default" size="lg" className="pulse-subtle">
              <Icon name="Download" size={18} />
              Download Compliance Report
            </Button>
            <Button variant="outline" size="lg">
              <Icon name="Play" size={18} />
              View Privacy Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyHeroSection;