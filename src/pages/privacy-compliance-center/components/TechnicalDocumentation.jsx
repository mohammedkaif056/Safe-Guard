import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TechnicalDocumentation = () => {
  const [activeDoc, setActiveDoc] = useState('ai-privacy');

  const documentationSections = [
    {
      id: 'ai-privacy',
      title: 'AI Privacy Processing',
      icon: 'Brain',
      description: 'How AI processes data without exposing personal information',
      content: {
        overview: `Our AI system employs federated learning and differential privacy to analyze tourist safety patterns without accessing individual personal data. The system processes anonymized behavioral patterns and location clusters rather than specific user information.`,
        techniques: [
          'Federated Learning: AI models train on device without data leaving user control',
          'Differential Privacy: Mathematical guarantees that individual data cannot be reverse-engineered',
          'Homomorphic Encryption: Computations on encrypted data without decryption',
          'Secure Multi-party Computation: Collaborative analysis without data sharing'
        ],
        implementation: `// Example: Differential Privacy Implementation
const addNoise = (value, epsilon = 1.0) => {
  const sensitivity = 1.0;
  const scale = sensitivity / epsilon;
  const noise = laplacianNoise(scale);
  return value + noise;
};

const processLocationData = (locations) => {
  return locations.map(loc => ({
    zone: addNoise(loc.zone),
    timestamp: addNoise(loc.timestamp),
    safetyScore: addNoise(loc.safetyScore)
  }));
};`
      }
    },
    {
      id: 'blockchain-identity',
      title: 'Blockchain Identity Verification',
      icon: 'Link',
      description: 'Zero-knowledge identity verification using blockchain technology',
      content: {
        overview: `Blockchain-based identity verification ensures tourist identity validation without storing or exposing personal information. Using zero-knowledge proofs, the system can verify identity claims without accessing the underlying data.`,
        techniques: [
          'Zero-Knowledge Proofs: Verify identity without revealing personal information',
          'Merkle Tree Verification: Efficient proof of identity membership',
          'Digital Signatures: Cryptographic identity authentication',
          'Decentralized Identifiers: Self-sovereign identity management'
        ],
        implementation: `// Example: Zero-Knowledge Identity Verification
const generateProof = (identity, challenge) => {
  const commitment = hash(identity + randomNonce());
  const proof = zkProof(identity, challenge, commitment);
  return { commitment, proof };
};

const verifyIdentity = (proof, challenge, commitment) => {
  return zkVerify(proof, challenge, commitment);
  // Returns true/false without revealing identity
};`
      }
    },
    {
      id: 'data-minimization',
      title: 'Data Minimization Protocols',
      icon: 'Minimize',
      description: 'Collecting only essential data for safety monitoring',
      content: {
        overview: `Our data minimization approach ensures we collect only the absolute minimum data required for safety monitoring. Advanced algorithms determine the least amount of information needed while maintaining safety effectiveness.`,
        techniques: [
          'Purpose Limitation: Data collection strictly limited to safety monitoring',
          'Temporal Boundaries: Automatic data expiration based on relevance',
          'Granularity Control: Adjustable precision based on safety requirements',
          'Contextual Processing: Location-aware data collection optimization'
        ],
        implementation: `// Example: Data Minimization Algorithm
const minimizeData = (rawData, safetyContext) => {
  const requiredFields = determineMininumFields(safetyContext);
  const temporalBounds = calculateRetentionPeriod(safetyContext);
  
  return {
    data: filterFields(rawData, requiredFields),
    expiry: Date.now() + temporalBounds,
    precision: adjustPrecision(rawData, safetyContext)
  };
};`
      }
    },
    {
      id: 'cross-border',
      title: 'Cross-Border Data Transfer',
      icon: 'Globe',
      description: 'Compliant international data transfer protocols',
      content: {
        overview: `International data transfers comply with multiple jurisdictional requirements through advanced encryption, data localization, and embassy coordination protocols. All transfers maintain privacy while enabling emergency response.`,
        techniques: [
          'Data Localization: Regional data storage with controlled access',
          'Embassy Protocols: Secure diplomatic data sharing channels',
          'Adequacy Decisions: Compliance with international transfer frameworks',
          'Binding Corporate Rules: Internal data transfer governance'
        ],
        implementation: `// Example: Cross-Border Transfer Protocol
const transferData = async (data, targetCountry) => {
  const compliance = await checkTransferCompliance(targetCountry);
  if (!compliance.allowed) return null;
  
  const encryptedData = encrypt(data, compliance.requirements);
  const transferLog = createAuditLog(data, targetCountry);
  
  return secureTransfer(encryptedData, targetCountry, transferLog);
};`
      }
    }
  ];

  const currentDoc = documentationSections?.find(doc => doc?.id === activeDoc);

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-section font-bold text-foreground mb-4">
            Technical Documentation
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive technical documentation explaining our privacy-preserving technologies, implementation details, and compliance methodologies for government and technical stakeholders.
          </p>
        </div>

        {/* Documentation Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {documentationSections?.map((doc) => (
            <button
              key={doc?.id}
              onClick={() => setActiveDoc(doc?.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                activeDoc === doc?.id
                  ? 'border-primary bg-primary/5' :'border-border bg-card hover:border-primary/50'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  activeDoc === doc?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}>
                  <Icon name={doc?.icon} size={16} />
                </div>
                <div className="font-semibold text-foreground text-sm">{doc?.title}</div>
              </div>
              <p className="text-xs text-muted-foreground">{doc?.description}</p>
            </button>
          ))}
        </div>

        {/* Documentation Content */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="p-6 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={currentDoc?.icon} size={20} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">{currentDoc?.title}</h3>
                <p className="text-muted-foreground">{currentDoc?.description}</p>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Overview */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-foreground mb-3">Overview</h4>
              <p className="text-muted-foreground leading-relaxed">
                {currentDoc?.content?.overview}
              </p>
            </div>

            {/* Techniques */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-foreground mb-4">Key Techniques</h4>
              <div className="space-y-3">
                {currentDoc?.content?.techniques?.map((technique, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                      <Icon name="Check" size={12} color="var(--color-primary)" />
                    </div>
                    <span className="text-muted-foreground">{technique}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation Example */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-foreground mb-4">Implementation Example</h4>
              <div className="bg-muted/50 border border-border rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                  {currentDoc?.content?.implementation}
                </pre>
              </div>
            </div>

            {/* Download Options */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="default">
                <Icon name="Download" size={16} />
                Download PDF Documentation
              </Button>
              <Button variant="outline">
                <Icon name="Code" size={16} />
                View Code Examples
              </Button>
              <Button variant="ghost">
                <Icon name="ExternalLink" size={16} />
                API Reference
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Icon name="BookOpen" size={24} color="var(--color-primary)" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">Developer Guide</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Comprehensive integration guide for government systems and third-party applications.
            </p>
            <Button variant="outline" size="sm" fullWidth>
              <Icon name="ArrowRight" size={14} />
              Access Guide
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
              <Icon name="FileText" size={24} color="var(--color-secondary)" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">Compliance Reports</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Detailed compliance reports and audit results from certified security firms.
            </p>
            <Button variant="outline" size="sm" fullWidth>
              <Icon name="Download" size={14} />
              Download Reports
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="w-12 h-12 bg-trust/10 rounded-lg flex items-center justify-center mb-4">
              <Icon name="MessageCircle" size={24} color="var(--color-trust)" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">Technical Support</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Direct access to our technical team for implementation and compliance questions.
            </p>
            <Button variant="outline" size="sm" fullWidth>
              <Icon name="Mail" size={14} />
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalDocumentation;