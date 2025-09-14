import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PrivacyControls = () => {
  const [activeControl, setActiveControl] = useState('consent');

  const privacyControls = [
    {
      id: 'consent',
      title: 'Blockchain Consent Management',
      icon: 'UserCheck',
      description: 'Immutable consent records with granular permission controls',
      features: [
        'Cryptographic consent signatures',
        'Granular data sharing permissions',
        'Consent withdrawal tracking',
        'Multi-language consent forms',
        'Audit trail maintenance'
      ],
      demoData: {
        consentRate: '98.7%',
        withdrawalTime: '< 2 minutes',
        languages: '12 supported'
      }
    },
    {
      id: 'anonymization',
      title: 'Data Anonymization Engine',
      icon: 'EyeOff',
      description: 'Advanced anonymization techniques preserving utility while protecting identity',
      features: [
        'K-anonymity implementation',
        'Differential privacy algorithms',
        'Data masking protocols',
        'Synthetic data generation',
        'Re-identification risk assessment'
      ],
      demoData: {
        anonymizationRate: '99.9%',
        utilityRetention: '94.2%',
        riskScore: 'Low (0.001%)'
      }
    },
    {
      id: 'deletion',
      title: 'Automated Data Deletion',
      icon: 'Trash2',
      description: 'Intelligent data lifecycle management with automated purging',
      features: [
        'Retention policy automation',
        'Secure data wiping protocols',
        'Cross-system deletion coordination',
        'Deletion verification reports',
        'Legal hold management'
      ],
      demoData: {
        deletionAccuracy: '100%',
        averageTime: '24 hours',
        verificationRate: '100%'
      }
    },
    {
      id: 'portability',
      title: 'Data Portability Suite',
      icon: 'Download',
      description: 'Seamless data export and transfer capabilities for user empowerment',
      features: [
        'Standardized data formats',
        'Encrypted export packages',
        'Cross-platform compatibility',
        'Metadata preservation',
        'Transfer verification'
      ],
      demoData: {
        exportFormats: '5 formats',
        transferTime: '< 5 minutes',
        successRate: '99.8%'
      }
    }
  ];

  const currentControl = privacyControls?.find(c => c?.id === activeControl);

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-section font-bold text-foreground mb-4">
            Interactive Privacy Controls
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Empowering tourists with complete control over their data through transparent, user-friendly privacy management tools that exceed regulatory requirements.
          </p>
        </div>

        {/* Control Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {privacyControls?.map((control) => (
            <button
              key={control?.id}
              onClick={() => setActiveControl(control?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeControl === control?.id
                  ? 'bg-primary text-primary-foreground shadow-government'
                  : 'bg-card text-muted-foreground hover:text-foreground hover:bg-muted border border-border'
              }`}
            >
              <Icon name={control?.icon} size={16} />
              <span className="text-sm">{control?.title}</span>
            </button>
          ))}
        </div>

        {/* Control Details */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Panel - Information */}
            <div className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={currentControl?.icon} size={24} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{currentControl?.title}</h3>
                  <p className="text-muted-foreground">{currentControl?.description}</p>
                </div>
              </div>

              {/* Features List */}
              <div className="space-y-3 mb-6">
                {currentControl?.features?.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-5 h-5 bg-success/10 rounded-full flex items-center justify-center mt-0.5">
                      <Icon name="Check" size={12} color="var(--color-success)" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-1 gap-4">
                {Object.entries(currentControl?.demoData)?.map(([key, value]) => (
                  <div key={key} className="bg-muted/50 rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1 capitalize">
                      {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                    </div>
                    <div className="text-lg font-semibold text-foreground">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Panel - Interactive Demo */}
            <div className="bg-muted/20 p-8 border-l border-border">
              <h4 className="text-lg font-semibold text-foreground mb-4">Live Demo Interface</h4>
              
              {/* Demo Interface */}
              <div className="bg-background border border-border rounded-lg p-6 space-y-4">
                {activeControl === 'consent' && (
                  <>
                    <div className="flex items-center justify-between p-3 bg-card rounded-lg">
                      <span className="text-sm text-foreground">Location Tracking</span>
                      <div className="w-10 h-6 bg-success rounded-full flex items-center justify-end px-1">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-card rounded-lg">
                      <span className="text-sm text-foreground">Emergency Contacts</span>
                      <div className="w-10 h-6 bg-success rounded-full flex items-center justify-end px-1">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-card rounded-lg">
                      <span className="text-sm text-foreground">Analytics Sharing</span>
                      <div className="w-10 h-6 bg-muted rounded-full flex items-center justify-start px-1">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </>
                )}

                {activeControl === 'anonymization' && (
                  <div className="space-y-3">
                    <div className="p-3 bg-card rounded-lg">
                      <div className="text-xs text-muted-foreground mb-1">Original Data</div>
                      <div className="font-mono text-sm text-foreground">user_id: 12345, location: [28.6139, 77.2090]</div>
                    </div>
                    <div className="flex justify-center">
                      <Icon name="ArrowDown" size={20} color="var(--color-primary)" />
                    </div>
                    <div className="p-3 bg-success/5 border border-success/20 rounded-lg">
                      <div className="text-xs text-success mb-1">Anonymized Data</div>
                      <div className="font-mono text-sm text-foreground">hash: a7b9c2d1, region: Delhi_Zone_3</div>
                    </div>
                  </div>
                )}

                {activeControl === 'deletion' && (
                  <div className="space-y-3">
                    <div className="p-3 bg-card rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">Trip Data (30 days old)</span>
                        <span className="text-xs text-warning bg-warning/10 px-2 py-1 rounded">Pending Deletion</span>
                      </div>
                    </div>
                    <Button variant="destructive" size="sm" fullWidth>
                      <Icon name="Trash2" size={16} />
                      Delete Now
                    </Button>
                  </div>
                )}

                {activeControl === 'portability' && (
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground mb-2">Export your data in:</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="p-2 bg-card hover:bg-muted rounded-lg text-xs text-center transition-colors">
                        JSON
                      </button>
                      <button className="p-2 bg-card hover:bg-muted rounded-lg text-xs text-center transition-colors">
                        CSV
                      </button>
                      <button className="p-2 bg-card hover:bg-muted rounded-lg text-xs text-center transition-colors">
                        XML
                      </button>
                      <button className="p-2 bg-card hover:bg-muted rounded-lg text-xs text-center transition-colors">
                        PDF
                      </button>
                    </div>
                    <Button variant="primary" size="sm" fullWidth>
                      <Icon name="Download" size={16} />
                      Generate Export
                    </Button>
                  </div>
                )}
              </div>

              <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center space-x-2 text-primary">
                  <Icon name="Info" size={16} />
                  <span className="text-sm font-medium">Interactive Demo</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  This is a demonstration interface. Real implementation includes additional security layers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyControls;