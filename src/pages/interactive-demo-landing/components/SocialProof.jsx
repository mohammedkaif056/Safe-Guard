import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProof = () => {
  const partnerships = [
    {
      name: "Ministry of Tourism",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop",
      type: "Government Partner",
      description: "Official safety technology partner"
    },
    {
      name: "Tourism Board India",
      logo: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=200&h=100&fit=crop",
      type: "Tourism Authority",
      description: "Nationwide implementation partner"
    },
    {
      name: "Embassy Network",
      logo: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200&h=100&fit=crop",
      type: "Diplomatic Partner",
      description: "Consular services integration"
    },
    {
      name: "State Police",
      logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&h=100&fit=crop",
      type: "Security Partner",
      description: "Emergency response coordination"
    }
  ];

  const certifications = [
    {
      name: "DPDP Compliance",
      icon: "Shield",
      description: "Digital Personal Data Protection Act 2023 certified",
      status: "Verified",
      color: "text-success"
    },
    {
      name: "GDPR Compliant",
      icon: "Globe",
      description: "European data protection standards",
      status: "Certified",
      color: "text-primary"
    },
    {
      name: "ISO 27001",
      icon: "Lock",
      description: "Information security management",
      status: "Audited",
      color: "text-secondary"
    },
    {
      name: "SOC 2 Type II",
      icon: "CheckCircle",
      description: "Security and availability controls",
      status: "Compliant",
      color: "text-accent"
    }
  ];

  const metrics = [
    {
      value: "2M+",
      label: "Tourists Protected",
      description: "Across 15+ destinations",
      icon: "Users",
      trend: "+23%"
    },
    {
      value: "99.7%",
      label: "Emergency Response Accuracy",
      description: "AI-powered incident detection",
      icon: "Target",
      trend: "+0.3%"
    },
    {
      value: "15sec",
      label: "Average Alert Time",
      description: "From incident to notification",
      icon: "Clock",
      trend: "-2sec"
    },
    {
      value: "24/7",
      label: "Continuous Monitoring",
      description: "Real-time safety intelligence",
      icon: "Eye",
      trend: "100%"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Award" size={16} />
            <span>Trusted by Governments</span>
          </div>
          <h2 className="text-section font-bold text-foreground mb-4">
            Proven Track Record of Safety Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Trusted by government agencies, tourism boards, and embassies worldwide 
            with industry-leading compliance and security certifications.
          </p>
        </div>

        {/* Performance Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics?.map((metric, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-elevated transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Icon name={metric?.icon} size={24} className="text-primary" />
              </div>
              
              <div className="space-y-2">
                <div className="text-3xl font-bold text-foreground">
                  {metric?.value}
                </div>
                <div className="font-medium text-foreground">
                  {metric?.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {metric?.description}
                </div>
                <div className="inline-flex items-center space-x-1 text-xs text-success bg-success/10 px-2 py-1 rounded-full">
                  <Icon name="TrendingUp" size={12} />
                  <span>{metric?.trend}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Partnership Logos */}
        <div className="mb-16">
          <h3 className="text-xl font-bold text-foreground text-center mb-8">
            Official Government & Tourism Partners
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerships?.map((partner, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300">
                <div className="w-full h-16 bg-muted rounded-lg mb-4 overflow-hidden">
                  <Image
                    src={partner?.logo}
                    alt={partner?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">{partner?.name}</h4>
                  <div className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full inline-block">
                    {partner?.type}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {partner?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Certifications */}
        <div className="bg-muted/30 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-foreground mb-2">
              Security & Compliance Certifications
            </h3>
            <p className="text-muted-foreground">
              Industry-leading security standards and data protection compliance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6 text-center">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 ${
                  cert?.color === 'text-success' ? 'bg-success/10' :
                  cert?.color === 'text-primary' ? 'bg-primary/10' :
                  cert?.color === 'text-secondary'? 'bg-secondary/10' : 'bg-accent/10'
                }`}>
                  <Icon name={cert?.icon} size={24} className={cert?.color} />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">{cert?.name}</h4>
                  <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                    cert?.color === 'text-success' ? 'bg-success/10 text-success' :
                    cert?.color === 'text-primary' ? 'bg-primary/10 text-primary' :
                    cert?.color === 'text-secondary'? 'bg-secondary/10 text-secondary' : 'bg-accent/10 text-accent'
                  }`}>
                    {cert?.status}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {cert?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Statement */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-2 bg-card border border-border rounded-lg px-6 py-3">
              <Icon name="Shield" size={20} className="text-success" />
              <span className="text-sm font-medium text-foreground">
                Trusted by 50+ Government Agencies Worldwide
              </span>
              <Icon name="CheckCircle" size={16} className="text-success" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;