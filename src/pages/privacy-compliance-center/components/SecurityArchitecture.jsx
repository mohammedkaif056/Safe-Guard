import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SecurityArchitecture = () => {
  const [activeLayer, setActiveLayer] = useState('encryption');

  const securityLayers = [
    {
      id: 'encryption',
      title: 'End-to-End Encryption',
      icon: 'Lock',
      level: 'Transport & Storage',
      description: 'Military-grade encryption protecting data in transit and at rest',
      technologies: ['AES-256-GCM', 'RSA-4096', 'ECDH P-384', 'ChaCha20-Poly1305'],
      metrics: {
        'Encryption Strength': '256-bit',
        'Key Rotation': 'Every 24 hours',
        'Performance Impact': '< 2ms latency'
      }
    },
    {
      id: 'identity',
      title: 'Zero-Knowledge Identity',
      icon: 'UserX',
      level: 'Identity Verification',
      description: 'Blockchain-based identity verification without exposing personal information',
      technologies: ['zk-SNARKs', 'Merkle Trees', 'Digital Signatures', 'Hash Functions'],
      metrics: {
        'Verification Time': '< 500ms',
        'Privacy Preservation': '100%',
        'False Positive Rate': '< 0.001%'
      }
    },
    {
      id: 'storage',
      title: 'Distributed Storage',
      icon: 'Database',
      level: 'Data Architecture',
      description: 'Decentralized storage preventing single points of failure',
      technologies: ['IPFS', 'Blockchain Anchoring', 'Redundant Nodes', 'Consensus Protocols'],
      metrics: {
        'Availability': '99.99%',
        'Replication Factor': '3x minimum',
        'Recovery Time': '< 1 minute'
      }
    },
    {
      id: 'monitoring',
      title: 'Real-time Monitoring',
      icon: 'Eye',
      level: 'Threat Detection',
      description: 'AI-powered security monitoring with automated threat response',
      technologies: ['ML Anomaly Detection', 'SIEM Integration', 'Behavioral Analysis', 'Automated Response'],
      metrics: {
        'Detection Speed': '< 100ms',
        'False Alarms': '< 0.1%',
        'Response Time': '< 5 seconds'
      }
    }
  ];

  const currentLayer = securityLayers?.find(l => l?.id === activeLayer);

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-section font-bold text-foreground mb-4">
            Security Architecture
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Multi-layered security infrastructure designed to protect tourist data while enabling intelligent safety monitoring through advanced cryptographic techniques and distributed systems.
          </p>
        </div>

        {/* Architecture Visualization */}
        <div className="mb-12">
          <div className="relative bg-card border border-border rounded-xl p-8 overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                {Array.from({ length: 48 })?.map((_, i) => (
                  <div key={i} className="border border-primary"></div>
                ))}
              </div>
            </div>

            {/* Security Layers */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {securityLayers?.map((layer, index) => (
                <div
                  key={layer?.id}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    activeLayer === layer?.id ? 'scale-105' : 'hover:scale-102'
                  }`}
                  onClick={() => setActiveLayer(layer?.id)}
                >
                  {/* Connection Lines */}
                  {index < securityLayers?.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30 z-10"></div>
                  )}

                  {/* Layer Card */}
                  <div className={`bg-background border-2 rounded-lg p-6 text-center transition-all duration-300 ${
                    activeLayer === layer?.id
                      ? 'border-primary shadow-elevated'
                      : 'border-border hover:border-primary/50'
                  }`}>
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                      activeLayer === layer?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      <Icon name={layer?.icon} size={28} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{layer?.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{layer?.level}</p>
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${
                      activeLayer === layer?.id
                        ? 'bg-primary/10 text-primary' :'bg-muted text-muted-foreground'
                    }`}>
                      <Icon name="Shield" size={12} />
                      <span>Active</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Layer Details */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Description */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={currentLayer?.icon} size={24} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{currentLayer?.title}</h3>
                  <p className="text-muted-foreground">{currentLayer?.level}</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {currentLayer?.description}
              </p>

              {/* Technologies */}
              <div>
                <h4 className="font-semibold text-foreground mb-3">Core Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {currentLayer?.technologies?.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Metrics */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Performance Metrics</h4>
              <div className="space-y-4">
                {Object.entries(currentLayer?.metrics)?.map(([metric, value]) => (
                  <div key={metric} className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{metric}</span>
                      <span className="font-semibold text-foreground">{value}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Security Audit */}
              <div className="mt-6 p-4 bg-success/5 border border-success/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                  <span className="font-medium text-success">Security Audit Passed</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Last audited by CyberSec Solutions on September 1, 2024. Next audit scheduled for March 1, 2025.
                </p>
              </div>

              {/* Penetration Testing */}
              <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Shield" size={16} color="var(--color-primary)" />
                  <span className="font-medium text-primary">Penetration Testing</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Monthly penetration testing by certified ethical hackers. Zero critical vulnerabilities found in last 12 months.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityArchitecture;