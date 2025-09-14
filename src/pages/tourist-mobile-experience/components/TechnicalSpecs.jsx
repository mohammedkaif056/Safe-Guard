import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TechnicalSpecs = () => {
  const [activeTab, setActiveTab] = useState('architecture');

  const tabs = [
    { id: 'architecture', label: 'System Architecture', icon: 'Cpu' },
    { id: 'security', label: 'Security & Privacy', icon: 'Shield' },
    { id: 'performance', label: 'Performance Metrics', icon: 'Zap' },
    { id: 'compatibility', label: 'Device Compatibility', icon: 'Smartphone' }
  ];

  const architectureData = {
    frontend: [
      { component: 'React Native App', description: 'Cross-platform mobile application', status: 'Production Ready' },
      { component: 'Progressive Web App', description: 'Offline-capable web interface', status: 'Production Ready' },
      { component: 'Real-time Dashboard', description: 'Government monitoring interface', status: 'Production Ready' }
    ],
    backend: [
      { component: 'Node.js API Gateway', description: 'Scalable REST and GraphQL APIs', status: 'Production Ready' },
      { component: 'AI Processing Engine', description: 'Machine learning and NLP services', status: 'Production Ready' },
      { component: 'Blockchain Identity', description: 'Decentralized identity verification', status: 'Beta Testing' }
    ],
    infrastructure: [
      { component: 'AWS Cloud Infrastructure', description: 'Auto-scaling compute and storage', status: 'Production Ready' },
      { component: 'Redis Cache Layer', description: 'High-performance data caching', status: 'Production Ready' },
      { component: 'PostgreSQL Database', description: 'ACID-compliant data storage', status: 'Production Ready' }
    ]
  };

  const securityFeatures = [
    {
      category: 'Data Protection',
      features: [
        'End-to-end encryption for all communications',
        'Zero-knowledge architecture for sensitive data',
        'GDPR and DPDP Act 2023 compliance',
        'Automatic data anonymization'
      ]
    },
    {
      category: 'Identity Security',
      features: [
        'Blockchain-based identity verification',
        'Biometric authentication support',
        'Multi-factor authentication',
        'Secure key management'
      ]
    },
    {
      category: 'Privacy Controls',
      features: [
        'Granular privacy settings',
        'Data retention policies',
        'Right to be forgotten implementation',
        'Consent management system'
      ]
    }
  ];

  const performanceMetrics = [
    { metric: 'Emergency Response Time', value: '< 3 seconds', description: 'From button press to authority notification' },
    { metric: 'App Launch Time', value: '< 2 seconds', description: 'Cold start on average mobile device' },
    { metric: 'Offline Functionality', value: '72 hours', description: 'Critical features work without internet' },
    { metric: 'Battery Impact', value: '< 2%', description: 'Daily battery consumption with background monitoring' },
    { metric: 'Data Usage', value: '< 5 MB', description: 'Monthly data consumption for active monitoring' },
    { metric: 'Location Accuracy', value: '± 3 meters', description: 'GPS precision in emergency situations' }
  ];

  const compatibilityData = {
    mobile: [
      { platform: 'iOS', versions: '13.0+', coverage: '98%', features: 'Full feature set' },
      { platform: 'Android', versions: '8.0+', coverage: '95%', features: 'Full feature set' },
      { platform: 'HarmonyOS', versions: '2.0+', coverage: '85%', features: 'Core features' }
    ],
    web: [
      { browser: 'Chrome', versions: '90+', coverage: '100%', features: 'PWA support' },
      { browser: 'Safari', versions: '14+', coverage: '100%', features: 'PWA support' },
      { browser: 'Firefox', versions: '88+', coverage: '98%', features: 'PWA support' },
      { browser: 'Edge', versions: '90+', coverage: '100%', features: 'PWA support' }
    ]
  };

  const renderArchitecture = () => (
    <div className="space-y-8">
      {Object.entries(architectureData)?.map(([category, components]) => (
        <div key={category} className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize">
            {category} Components
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {components?.map((component, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{component?.component}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    component?.status === 'Production Ready' ?'bg-green-100 text-green-800' :'bg-yellow-100 text-yellow-800'
                  }`}>
                    {component?.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{component?.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      {securityFeatures?.map((category, index) => (
        <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Icon name="Shield" size={20} color="#059669" className="mr-2" />
            {category?.category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category?.features?.map((feature, featureIndex) => (
              <div key={featureIndex} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Compliance Badges */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance & Certifications</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['GDPR', 'DPDP Act 2023', 'ISO 27001', 'SOC 2 Type II']?.map((cert, index) => (
            <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <Icon name="Award" size={24} color="white" />
              </div>
              <p className="text-sm font-medium text-gray-900">{cert}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPerformance = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {performanceMetrics?.map((metric, index) => (
        <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Zap" size={24} color="white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{metric?.metric}</h3>
          <div className="text-3xl font-bold text-blue-600 mb-2">{metric?.value}</div>
          <p className="text-sm text-gray-600">{metric?.description}</p>
        </div>
      ))}
    </div>
  );

  const renderCompatibility = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Icon name="Smartphone" size={20} color="#1E40AF" className="mr-2" />
          Mobile Platforms
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Platform</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Versions</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Market Coverage</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Features</th>
              </tr>
            </thead>
            <tbody>
              {compatibilityData?.mobile?.map((platform, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{platform?.platform}</td>
                  <td className="py-3 px-4 text-gray-600">{platform?.versions}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {platform?.coverage}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{platform?.features}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Icon name="Globe" size={20} color="#059669" className="mr-2" />
          Web Browsers
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Browser</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Versions</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Compatibility</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Special Features</th>
              </tr>
            </thead>
            <tbody>
              {compatibilityData?.web?.map((browser, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{browser?.browser}</td>
                  <td className="py-3 px-4 text-gray-600">{browser?.versions}</td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {browser?.coverage}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{browser?.features}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const tabContent = {
    architecture: renderArchitecture,
    security: renderSecurity,
    performance: renderPerformance,
    compatibility: renderCompatibility
  };

  return (
    <div className="bg-gray-50 rounded-2xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Technical Specifications
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Comprehensive technical details about SafeGuard Tourist's architecture, security, and performance
        </p>
      </div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap justify-center mb-8 bg-white rounded-xl p-2 shadow-sm border border-gray-200">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab?.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="min-h-[400px]">
        {tabContent?.[activeTab]()}
      </div>
      {/* Download Technical Documentation */}
      <div className="mt-8 text-center">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Need More Technical Details?
          </h3>
          <p className="text-gray-600 mb-4">
            Download our comprehensive technical documentation and API specifications
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" iconName="Download" iconPosition="left">
              API Documentation
            </Button>
            <Button variant="outline" iconName="FileText" iconPosition="left">
              Architecture Guide
            </Button>
            <Button variant="default" iconName="Code" iconPosition="left">
              Developer SDK
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSpecs;