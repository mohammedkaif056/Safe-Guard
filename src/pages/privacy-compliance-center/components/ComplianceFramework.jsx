import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ComplianceFramework = () => {
  const [activeFramework, setActiveFramework] = useState('dpdp');

  const frameworks = [
    {
      id: 'dpdp',
      name: 'DPDP Act 2023',
      region: 'India',
      icon: 'Flag',
      status: 'Fully Compliant',
      statusColor: 'success',
      description: 'Complete adherence to India\'s Digital Personal Data Protection Act 2023, ensuring lawful processing of tourist data within Indian jurisdiction.',
      features: [
        'Consent-based data processing',
        'Right to data portability',
        'Automated data deletion',
        'Breach notification protocols',
        'Cross-border transfer safeguards'
      ],
      certificationDate: '2024-08-15',
      nextAudit: '2025-02-15'
    },
    {
      id: 'gdpr',
      name: 'GDPR',
      region: 'European Union',
      icon: 'Globe',
      status: 'Certified',
      statusColor: 'primary',
      description: 'Full compliance with General Data Protection Regulation for European tourists, ensuring privacy rights across all EU member states.',
      features: [
        'Privacy by design architecture',
        'Data subject rights management',
        'Lawful basis documentation',
        'Data Protection Impact Assessments',
        'EU representative appointment'
      ],
      certificationDate: '2024-07-20',
      nextAudit: '2025-01-20'
    },
    {
      id: 'iso27001',
      name: 'ISO 27001',
      region: 'International',
      icon: 'Award',
      status: 'Certified',
      statusColor: 'secondary',
      description: 'International standard for information security management systems, ensuring comprehensive security controls and risk management.',
      features: [
        'Information security policies',
        'Risk assessment procedures',
        'Security incident management',
        'Business continuity planning',
        'Supplier security requirements'
      ],
      certificationDate: '2024-06-10',
      nextAudit: '2025-06-10'
    },
    {
      id: 'soc2',
      name: 'SOC 2 Type II',
      region: 'United States',
      icon: 'Shield',
      status: 'Audited',
      statusColor: 'trust',
      description: 'Service Organization Control 2 certification demonstrating security, availability, and confidentiality controls for US government partnerships.',
      features: [
        'Security control effectiveness',
        'System availability monitoring',
        'Processing integrity validation',
        'Confidentiality safeguards',
        'Privacy protection measures'
      ],
      certificationDate: '2024-09-01',
      nextAudit: '2025-03-01'
    }
  ];

  const currentFramework = frameworks?.find(f => f?.id === activeFramework);

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-section font-bold text-foreground mb-4">
            Compliance Framework
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our multi-jurisdictional compliance approach ensures data protection standards across all operational territories, providing government partners with confidence in our regulatory adherence.
          </p>
        </div>

        {/* Framework Selector */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {frameworks?.map((framework) => (
            <button
              key={framework?.id}
              onClick={() => setActiveFramework(framework?.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                activeFramework === framework?.id
                  ? 'border-primary bg-primary/5' :'border-border bg-card hover:border-primary/50'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  activeFramework === framework?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}>
                  <Icon name={framework?.icon} size={16} />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{framework?.name}</div>
                  <div className="text-xs text-muted-foreground">{framework?.region}</div>
                </div>
              </div>
              <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                framework?.statusColor === 'success' ? 'bg-success/10 text-success' :
                framework?.statusColor === 'primary' ? 'bg-primary/10 text-primary' :
                framework?.statusColor === 'secondary'? 'bg-secondary/10 text-secondary' : 'bg-trust/10 text-trust'
              }`}>
                <Icon name="CheckCircle" size={12} />
                <span>{framework?.status}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Framework Details */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Details */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={currentFramework?.icon} size={24} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{currentFramework?.name}</h3>
                  <p className="text-muted-foreground">{currentFramework?.region}</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {currentFramework?.description}
              </p>

              {/* Certification Info */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">Certified Date</div>
                  <div className="font-semibold text-foreground">{currentFramework?.certificationDate}</div>
                </div>
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="text-sm text-muted-foreground mb-1">Next Audit</div>
                  <div className="font-semibold text-foreground">{currentFramework?.nextAudit}</div>
                </div>
              </div>
            </div>

            {/* Right Column - Features */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Key Compliance Features</h4>
              <div className="space-y-3">
                {currentFramework?.features?.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center mt-0.5">
                      <Icon name="Check" size={12} color="var(--color-success)" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Download Certificate */}
              <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-foreground">Compliance Certificate</div>
                    <div className="text-sm text-muted-foreground">Official certification document</div>
                  </div>
                  <button className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors">
                    <Icon name="Download" size={16} />
                    <span className="text-sm font-medium">Download</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceFramework;