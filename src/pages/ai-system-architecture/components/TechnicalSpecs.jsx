import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TechnicalSpecs = () => {
  const [activeTab, setActiveTab] = useState('architecture');

  const tabs = [
    { id: 'architecture', label: 'System Architecture', icon: 'Layers' },
    { id: 'security', label: 'Security Framework', icon: 'Shield' },
    { id: 'performance', label: 'Performance Metrics', icon: 'Zap' },
    { id: 'compliance', label: 'Compliance Standards', icon: 'CheckCircle' }
  ];

  const architectureSpecs = [
    {
      category: "Core Infrastructure",
      items: [
        { label: "Microservices Architecture", value: "Docker + Kubernetes", status: "active" },
        { label: "Database System", value: "PostgreSQL + Redis Cache", status: "active" },
        { label: "Message Queue", value: "Apache Kafka", status: "active" },
        { label: "Load Balancer", value: "NGINX + HAProxy", status: "active" }
      ]
    },
    {
      category: "AI/ML Stack",
      items: [
        { label: "Machine Learning", value: "TensorFlow + PyTorch", status: "active" },
        { label: "Natural Language Processing", value: "spaCy + BERT", status: "active" },
        { label: "Computer Vision", value: "OpenCV + YOLO", status: "active" },
        { label: "Real-time Analytics", value: "Apache Spark", status: "active" }
      ]
    },
    {
      category: "Integration Layer",
      items: [
        { label: "API Gateway", value: "Kong + GraphQL", status: "active" },
        { label: "Government APIs", value: "DigiLocker + Passport Seva", status: "integration" },
        { label: "Embassy Systems", value: "Consular API + IVMS", status: "integration" },
        { label: "Emergency Services", value: "E-911 + Local Emergency", status: "active" }
      ]
    }
  ];

  const securitySpecs = [
    {
      category: "Data Protection",
      items: [
        { label: "Encryption", value: "AES-256 + RSA-4096", status: "active" },
        { label: "Key Management", value: "HashiCorp Vault", status: "active" },
        { label: "Data Anonymization", value: "Differential Privacy", status: "active" },
        { label: "Blockchain Identity", value: "Hyperledger Fabric", status: "active" }
      ]
    },
    {
      category: "Access Control",
      items: [
        { label: "Authentication", value: "OAuth 2.0 + SAML", status: "active" },
        { label: "Authorization", value: "RBAC + ABAC", status: "active" },
        { label: "Multi-Factor Auth", value: "TOTP + Biometric", status: "active" },
        { label: "Session Management", value: "JWT + Refresh Tokens", status: "active" }
      ]
    },
    {
      category: "Monitoring & Audit",
      items: [
        { label: "Security Monitoring", value: "SIEM + SOC", status: "active" },
        { label: "Audit Logging", value: "ELK Stack", status: "active" },
        { label: "Threat Detection", value: "ML-based Anomaly Detection", status: "active" },
        { label: "Incident Response", value: "Automated + Manual", status: "active" }
      ]
    }
  ];

  const performanceSpecs = [
    {
      category: "Response Times",
      items: [
        { label: "Emergency Detection", value: "< 50ms", status: "excellent" },
        { label: "Location Updates", value: "< 100ms", status: "excellent" },
        { label: "Dashboard Refresh", value: "< 200ms", status: "good" },
        { label: "Report Generation", value: "< 2s", status: "good" }
      ]
    },
    {
      category: "Scalability",
      items: [
        { label: "Concurrent Users", value: "1M+ active users", status: "excellent" },
        { label: "Data Processing", value: "10TB+ daily", status: "excellent" },
        { label: "API Requests", value: "100K+ per second", status: "excellent" },
        { label: "Geographic Coverage", value: "50+ countries", status: "good" }
      ]
    },
    {
      category: "Reliability",
      items: [
        { label: "System Uptime", value: "99.99% SLA", status: "excellent" },
        { label: "Data Backup", value: "Real-time + Daily", status: "excellent" },
        { label: "Disaster Recovery", value: "< 15 min RTO", status: "excellent" },
        { label: "Failover Time", value: "< 30 seconds", status: "good" }
      ]
    }
  ];

  const complianceSpecs = [
    {
      category: "Privacy Regulations",
      items: [
        { label: "GDPR Compliance", value: "Full Implementation", status: "certified" },
        { label: "DPDP Act 2023", value: "India Compliance", status: "certified" },
        { label: "CCPA Compliance", value: "California Privacy", status: "certified" },
        { label: "Data Localization", value: "Country-specific", status: "active" }
      ]
    },
    {
      category: "Security Standards",
      items: [
        { label: "ISO 27001", value: "Information Security", status: "certified" },
        { label: "SOC 2 Type II", value: "Security Controls", status: "certified" },
        { label: "NIST Framework", value: "Cybersecurity", status: "certified" },
        { label: "PCI DSS", value: "Payment Security", status: "certified" }
      ]
    },
    {
      category: "Government Standards",
      items: [
        { label: "FedRAMP", value: "US Government", status: "in-progress" },
        { label: "STQC Certification", value: "India Government", status: "certified" },
        { label: "Common Criteria", value: "International", status: "in-progress" },
        { label: "FIPS 140-2", value: "Cryptographic", status: "certified" }
      ]
    }
  ];

  const getSpecData = () => {
    switch (activeTab) {
      case 'architecture': return architectureSpecs;
      case 'security': return securitySpecs;
      case 'performance': return performanceSpecs;
      case 'compliance': return complianceSpecs;
      default: return architectureSpecs;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'excellent': return 'text-success';
      case 'good': return 'text-warning';
      case 'certified': return 'text-trust';
      case 'integration': return 'text-accent';
      case 'in-progress': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'CheckCircle';
      case 'excellent': return 'Star';
      case 'good': return 'CheckCircle';
      case 'certified': return 'Award';
      case 'integration': return 'Link';
      case 'in-progress': return 'Clock';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-elevated">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Technical Specifications
        </h2>
        <p className="text-muted-foreground">
          Comprehensive technical details of SafeGuard Tourist's infrastructure and capabilities
        </p>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8 px-6">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Content */}
      <div className="p-6">
        <div className="space-y-8">
          {getSpecData()?.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Folder" size={18} className="mr-2 text-trust" />
                {category?.category}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category?.items?.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-foreground">
                        {item?.label}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item?.value}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getStatusIcon(item?.status)} 
                        size={16} 
                        className={getStatusColor(item?.status)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Download Documentation */}
        <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Technical Documentation
              </h4>
              <p className="text-muted-foreground">
                Download comprehensive technical specifications and integration guides
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                API Docs
              </Button>
              <Button variant="default" size="sm" iconName="FileText" iconPosition="left">
                Full Specs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSpecs;