import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CertificationDisplay = () => {
  const [selectedCertification, setSelectedCertification] = useState(null);

  const certifications = [
    {
      id: 'iso27001',
      name: 'ISO 27001:2013',
      issuer: 'International Organization for Standardization',
      category: 'Information Security',
      status: 'Active',
      issueDate: '2024-06-10',
      expiryDate: '2027-06-10',
      certificateNumber: 'ISO-27001-2024-SGT-001',
      scope: 'Information Security Management System for Tourist Safety Platform',
      description: 'International standard for information security management systems, ensuring comprehensive security controls and risk management across all organizational processes.',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop',
      benefits: [
        'Systematic approach to managing sensitive information',
        'Risk-based security controls implementation',
        'Continuous improvement of security processes',
        'International recognition and trust'
      ]
    },
    {
      id: 'soc2',
      name: 'SOC 2 Type II',
      issuer: 'American Institute of CPAs',
      category: 'Service Organization Controls',
      status: 'Active',
      issueDate: '2024-09-01',
      expiryDate: '2025-09-01',
      certificateNumber: 'SOC2-2024-SGT-002',
      scope: 'Security, Availability, and Confidentiality Controls',
      description: 'Service Organization Control 2 certification demonstrating security, availability, and confidentiality controls for cloud-based services.',
      logo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=100&h=100&fit=crop',
      benefits: [
        'Third-party validation of security controls',
        'Demonstrated commitment to data protection',
        'Enhanced customer and partner confidence',
        'Compliance with US government requirements'
      ]
    },
    {
      id: 'gdpr',
      name: 'GDPR Compliance',
      issuer: 'European Data Protection Board',
      category: 'Data Protection',
      status: 'Certified',
      issueDate: '2024-07-20',
      expiryDate: '2025-07-20',
      certificateNumber: 'GDPR-2024-SGT-003',
      scope: 'General Data Protection Regulation Compliance',
      description: 'Full compliance with European Union General Data Protection Regulation for processing personal data of EU citizens.',
      logo: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=100&h=100&fit=crop',
      benefits: [
        'Legal compliance for EU operations',
        'Enhanced data subject rights protection',
        'Reduced regulatory risk exposure',
        'Improved data governance practices'
      ]
    },
    {
      id: 'dpdp',
      name: 'DPDP Act Compliance',
      issuer: 'Ministry of Electronics and IT, India',
      category: 'Data Protection',
      status: 'Compliant',
      issueDate: '2024-08-15',
      expiryDate: '2025-08-15',
      certificateNumber: 'DPDP-2024-SGT-004',
      scope: 'Digital Personal Data Protection Act 2023 Compliance',
      description: 'Complete adherence to India\'s Digital Personal Data Protection Act 2023 for lawful processing of personal data.',
      logo: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=100&h=100&fit=crop',
      benefits: [
        'Legal compliance for Indian operations',
        'Consent-based data processing framework',
        'Cross-border transfer compliance',
        'Enhanced user privacy rights'
      ]
    },
    {
      id: 'cybersecurity',
      name: 'Government Cybersecurity Approval',
      issuer: 'National Cyber Security Centre',
      category: 'Cybersecurity',
      status: 'Approved',
      issueDate: '2024-05-30',
      expiryDate: '2025-05-30',
      certificateNumber: 'NCSC-2024-SGT-005',
      scope: 'Government-Grade Cybersecurity Standards',
      description: 'Approval for handling government-sensitive information with appropriate cybersecurity measures and incident response capabilities.',
      logo: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop',
      benefits: [
        'Government partnership eligibility',
        'Enhanced security posture validation',
        'Incident response capability certification',
        'National security compliance'
      ]
    },
    {
      id: 'penetration',
      name: 'Penetration Testing Certificate',
      issuer: 'CyberSec Solutions Ltd.',
      category: 'Security Testing',
      status: 'Passed',
      issueDate: '2024-09-01',
      expiryDate: '2025-03-01',
      certificateNumber: 'PENTEST-2024-SGT-006',
      scope: 'Comprehensive Security Assessment',
      description: 'Independent penetration testing certification demonstrating robust security against advanced persistent threats.',
      logo: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100&h=100&fit=crop',
      benefits: [
        'Independent security validation',
        'Vulnerability assessment completion',
        'Advanced threat resistance proof',
        'Continuous security monitoring'
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': case'certified': case'compliant': case'approved': case'passed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'expired':
        return 'error';
      default:
        return 'muted';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-section font-bold text-foreground mb-4">
            Security Certifications & Audits
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive certification portfolio demonstrates unwavering commitment to security, privacy, and compliance standards required for government partnerships and international operations.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {certifications?.map((cert) => (
            <div
              key={cert?.id}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-elevated transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedCertification(cert)}
            >
              {/* Certificate Header */}
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={cert?.logo}
                    alt={`${cert?.name} logo`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1 truncate">{cert?.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{cert?.issuer}</p>
                  <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                    getStatusColor(cert?.status) === 'success' ? 'bg-success/10 text-success' :
                    getStatusColor(cert?.status) === 'warning' ? 'bg-warning/10 text-warning' :
                    getStatusColor(cert?.status) === 'error'? 'bg-error/10 text-error' : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon name="CheckCircle" size={12} />
                    <span>{cert?.status}</span>
                  </div>
                </div>
              </div>

              {/* Certificate Info */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="text-foreground font-medium">{cert?.category}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Valid Until:</span>
                  <span className="text-foreground font-medium">{formatDate(cert?.expiryDate)}</span>
                </div>
              </div>

              {/* View Details Button */}
              <Button variant="outline" size="sm" fullWidth>
                <Icon name="Eye" size={14} />
                View Details
              </Button>
            </div>
          ))}
        </div>

        {/* Certification Summary */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">6</div>
              <div className="text-sm text-muted-foreground">Active Certifications</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Compliance Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">0</div>
              <div className="text-sm text-muted-foreground">Security Incidents</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-trust mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Monitoring</div>
            </div>
          </div>
        </div>

        {/* Certification Modal */}
        {selectedCertification && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden">
                    <Image
                      src={selectedCertification?.logo}
                      alt={`${selectedCertification?.name} logo`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{selectedCertification?.name}</h3>
                    <p className="text-muted-foreground">{selectedCertification?.issuer}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCertification(null)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {selectedCertification?.description}
                </p>

                {/* Certificate Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Certificate Number</div>
                    <div className="font-mono text-sm text-foreground">{selectedCertification?.certificateNumber}</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Issue Date</div>
                    <div className="font-medium text-foreground">{formatDate(selectedCertification?.issueDate)}</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Expiry Date</div>
                    <div className="font-medium text-foreground">{formatDate(selectedCertification?.expiryDate)}</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="text-sm text-muted-foreground mb-1">Status</div>
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      getStatusColor(selectedCertification?.status) === 'success' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                    }`}>
                      <Icon name="CheckCircle" size={12} />
                      <span>{selectedCertification?.status}</span>
                    </div>
                  </div>
                </div>

                {/* Scope */}
                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-2">Certification Scope</h4>
                  <p className="text-muted-foreground">{selectedCertification?.scope}</p>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="font-semibold text-foreground mb-3">Key Benefits</h4>
                  <div className="space-y-2">
                    {selectedCertification?.benefits?.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Icon name="Check" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="default">
                    <Icon name="Download" size={16} />
                    Download Certificate
                  </Button>
                  <Button variant="outline">
                    <Icon name="ExternalLink" size={16} />
                    Verify Online
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CertificationDisplay;