import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SystemOverview from './components/SystemOverview';
import AIModuleCard from './components/AIModuleCard';
import TechnicalSpecs from './components/TechnicalSpecs';
import InteractiveDemo from './components/InteractiveDemo';

const AISystemArchitecture = () => {
  const [expandedModule, setExpandedModule] = useState(null);

  // Add API_KEY declaration
  const API_KEY = import.meta?.env?.VITE_API_KEY || 'your-api-key-here';

  const aiModules = [
    {
      id: 'emergency-detection',
      name: 'Emergency Detection',
      description: 'Real-time analysis of distress signals and emergency situations',
      icon: 'AlertTriangle',
      color: 'text-error',
      bgColor: 'bg-error/10',
      status: 'active',
      accuracy: '94.2%',
      processingTime: '< 50ms',
      dataSources: '15+ sensors',
      apiEndpoints: '8 endpoints',
      compliance: 'GDPR, DPDP',
      integration: 'Emergency Services',
      codeExample: `// Emergency Detection API
const detectEmergency = async (sensorData) => {
  const response = await fetch('/api/v1/emergency/detect', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      location: sensorData.gps,
      biometrics: sensorData.vitals,
      audio: sensorData.audioSignal,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Simulating real-time emergency detection with biometric and audio analysis',
      demoMetrics: [
        { label: 'Heart Rate Anomaly', value: 'Detected' },
        { label: 'Audio Distress', value: '87% confidence' },
        { label: 'Location Risk', value: 'Medium' },
        { label: 'Response Time', value: '23 seconds' }
      ],
      govIntegrations: [
        { system: 'Emergency Services', purpose: 'Automatic alert dispatch' },
        { system: 'Embassy Network', purpose: 'Citizen safety notification' }
      ]
    },
    {
      id: 'geofence-monitoring',
      name: 'Geo-fence Monitoring',
      description: 'Intelligent boundary tracking and location-based safety alerts',
      icon: 'MapPin',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      status: 'active',
      accuracy: '98.7%',
      processingTime: '< 100ms',
      dataSources: 'GPS + Cell towers',
      apiEndpoints: '12 endpoints',
      compliance: 'Location Privacy',
      integration: 'Tourism Boards',
      codeExample: `// Geo-fence Monitoring API
const monitorGeofence = async (touristId, location) => {
  const response = await fetch('/api/v1/geofence/monitor', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      touristId: touristId,
      latitude: location.lat,
      longitude: location.lng,
      accuracy: location.accuracy,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Tracking tourist movement across predefined safe zones and restricted areas',
      demoMetrics: [
        { label: 'Active Zones', value: '12 monitored' },
        { label: 'Boundary Status', value: 'Within safe zone' },
        { label: 'Risk Areas', value: '3 nearby' },
        { label: 'Coverage', value: '94% area' }
      ],
      govIntegrations: [
        { system: 'Tourism Department', purpose: 'Zone management and updates' },
        { system: 'Local Police', purpose: 'Restricted area monitoring' }
      ]
    },
    {
      id: 'behavioral-analysis',
      name: 'Behavioral Analysis',
      description: 'AI-powered pattern recognition for tourist safety insights',
      icon: 'TrendingUp',
      color: 'text-trust',
      bgColor: 'bg-trust/10',
      status: 'active',
      accuracy: '91.5%',
      processingTime: '< 200ms',
      dataSources: 'Movement + Activity',
      apiEndpoints: '10 endpoints',
      compliance: 'Privacy by Design',
      integration: 'Analytics Platform',
      codeExample: `// Behavioral Analysis API
const analyzeBehavior = async (behaviorData) => {
  const response = await fetch('/api/v1/behavior/analyze', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      movementPattern: behaviorData.movement,
      activityLevel: behaviorData.activity,
      socialInteraction: behaviorData.social,
      timeSpent: behaviorData.duration,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Analyzing tourist behavior patterns to predict potential safety risks',
      demoMetrics: [
        { label: 'Behavior Pattern', value: 'Normal' },
        { label: 'Anomaly Score', value: '0.12 (Low)' },
        { label: 'Risk Prediction', value: '96% Safe' },
        { label: 'Confidence Level', value: '91.5%' }
      ],
      govIntegrations: [
        { system: 'Tourism Analytics', purpose: 'Visitor behavior insights' },
        { system: 'Safety Department', purpose: 'Risk pattern identification' }
      ]
    },
    {
      id: 'risk-assessment',
      name: 'Risk Assessment',
      description: 'Comprehensive safety risk evaluation and scoring system',
      icon: 'Shield',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      status: 'active',
      accuracy: '96.3%',
      processingTime: '< 150ms',
      dataSources: 'Multi-source data',
      apiEndpoints: '15 endpoints',
      compliance: 'Risk Management',
      integration: 'Government Systems',
      codeExample: `// Risk Assessment API
const assessRisk = async (riskFactors) => {
  const response = await fetch('/api/v1/risk/assess', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      location: riskFactors.location,
      timeOfDay: riskFactors.time,
      weatherConditions: riskFactors.weather,
      crowdDensity: riskFactors.crowd,
      historicalData: riskFactors.history,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Real-time risk assessment combining multiple safety factors',
      demoMetrics: [
        { label: 'Overall Risk Score', value: '2.3/10 (Low)' },
        { label: 'Location Safety', value: '8.7/10' },
        { label: 'Time Factor', value: '9.1/10' },
        { label: 'Weather Impact', value: '7.8/10' }
      ],
      govIntegrations: [
        { system: 'Risk Management', purpose: 'Centralized risk monitoring' },
        { system: 'Emergency Planning', purpose: 'Proactive safety measures' }
      ]
    },
    {
      id: 'multilang-processing',
      name: 'Multi-language Processing',
      description: 'Real-time translation and communication support system',
      icon: 'Languages',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      status: 'active',
      accuracy: '93.8%',
      processingTime: '< 300ms',
      dataSources: 'Voice + Text',
      apiEndpoints: '20 endpoints',
      compliance: 'Language Privacy',
      integration: 'Communication Hub',
      codeExample: `// Multi-language Processing API
const processLanguage = async (inputData) => {
  const response = await fetch('/api/v1/language/process', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text: inputData.message,
      sourceLanguage: inputData.from,
      targetLanguage: inputData.to,
      context: inputData.context,
      urgency: inputData.priority,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Processing emergency communications in 50+ languages with context awareness',
      demoMetrics: [
        { label: 'Languages Supported', value: '50+ active' },
        { label: 'Translation Accuracy', value: '93.8%' },
        { label: 'Response Time', value: '< 300ms' },
        { label: 'Context Understanding', value: '89.2%' }
      ],
      govIntegrations: [
        { system: 'Embassy Services', purpose: 'Multilingual citizen support' },
        { system: 'Tourism Help Desk', purpose: 'Language barrier resolution' }
      ]
    },
    {
      id: 'crowd-density',
      name: 'Crowd Density Analysis',
      description: 'Real-time crowd monitoring and congestion prediction',
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      status: 'active',
      accuracy: '95.1%',
      processingTime: '< 250ms',
      dataSources: 'Camera + Mobile',
      apiEndpoints: '14 endpoints',
      compliance: 'Crowd Privacy',
      integration: 'Venue Management',
      codeExample: `// Crowd Density Analysis API
const analyzeCrowd = async (venueData) => {
  const response = await fetch('/api/v1/crowd/analyze', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      venueId: venueData.venue,
      currentCount: venueData.count,
      capacity: venueData.maxCapacity,
      entryRate: venueData.inflow,
      exitRate: venueData.outflow,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Monitoring crowd levels at popular tourist destinations with predictive analytics',
      demoMetrics: [
        { label: 'Current Density', value: 'Medium (67%)' },
        { label: 'Peak Prediction', value: 'In 2 hours' },
        { label: 'Safety Level', value: 'Optimal' },
        { label: 'Congestion Risk', value: 'Low' }
      ],
      govIntegrations: [
        { system: 'Venue Management', purpose: 'Capacity control and safety' },
        { system: 'Traffic Control', purpose: 'Crowd flow optimization' }
      ]
    },
    {
      id: 'weather-integration',
      name: 'Weather Integration',
      description: 'Weather-based safety alerts and activity recommendations',
      icon: 'Cloud',
      color: 'text-trust',
      bgColor: 'bg-trust/10',
      status: 'active',
      accuracy: '97.2%',
      processingTime: '< 100ms',
      dataSources: 'Weather APIs',
      apiEndpoints: '8 endpoints',
      compliance: 'Data Accuracy',
      integration: 'Meteorological Dept',
      codeExample: `// Weather Integration API
const getWeatherSafety = async (location) => {
  const response = await fetch('/api/v1/weather/safety', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      latitude: location.lat,
      longitude: location.lng,
      activities: location.plannedActivities,
      duration: location.stayDuration,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Providing weather-based safety recommendations for tourist activities',
      demoMetrics: [
        { label: 'Current Conditions', value: 'Clear, 28°C' },
        { label: 'Safety Rating', value: 'Excellent' },
        { label: 'Activity Suitability', value: '9/10' },
        { label: 'Alert Level', value: 'None' }
      ],
      govIntegrations: [
        { system: 'Meteorological Dept', purpose: 'Real-time weather data' },
        { system: 'Disaster Management', purpose: 'Weather emergency alerts' }
      ]
    },
    {
      id: 'medical-alert',
      name: 'Medical Alert System',
      description: 'Health monitoring and medical emergency response',
      icon: 'Heart',
      color: 'text-error',
      bgColor: 'bg-error/10',
      status: 'active',
      accuracy: '92.7%',
      processingTime: '< 75ms',
      dataSources: 'Wearables + Manual',
      apiEndpoints: '18 endpoints',
      compliance: 'Medical Privacy',
      integration: 'Healthcare System',
      codeExample: `// Medical Alert System API
const monitorHealth = async (healthData) => {
  const response = await fetch('/api/v1/medical/monitor', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      heartRate: healthData.hr,
      bloodPressure: healthData.bp,
      oxygenLevel: healthData.spo2,
      temperature: healthData.temp,
      medicalHistory: healthData.history,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Continuous health monitoring with automatic medical emergency detection',
      demoMetrics: [
        { label: 'Vital Signs', value: 'Normal range' },
        { label: 'Health Score', value: '8.5/10' },
        { label: 'Alert Status', value: 'No alerts' },
        { label: 'Medical Risk', value: 'Low' }
      ],
      govIntegrations: [
        { system: 'Healthcare Network', purpose: 'Medical emergency response' },
        { system: 'Insurance System', purpose: 'Medical coverage verification' }
      ]
    },
    {
      id: 'embassy-notification',
      name: 'Embassy Notification',
      description: 'Automated diplomatic mission alerts and citizen tracking',
      icon: 'Flag',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      status: 'active',
      accuracy: '99.1%',
      processingTime: '< 200ms',
      dataSources: 'Passport + Location',
      apiEndpoints: '12 endpoints',
      compliance: 'Diplomatic Protocol',
      integration: 'Embassy Network',
      codeExample: `// Embassy Notification API
const notifyEmbassy = async (citizenData) => {
  const response = await fetch('/api/v1/embassy/notify', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      passportNumber: citizenData.passport,
      nationality: citizenData.country,
      location: citizenData.currentLocation,
      emergencyType: citizenData.emergency,
      severity: citizenData.level,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Automatic embassy notification system for citizen safety incidents',
      demoMetrics: [
        { label: 'Embassy Response', value: 'Acknowledged' },
        { label: 'Notification Time', value: '< 2 minutes' },
        { label: 'Citizen Status', value: 'Safe' },
        { label: 'Support Level', value: 'Standard' }
      ],
      govIntegrations: [
        { system: 'Embassy Network', purpose: 'Citizen safety coordination' },
        { system: 'Consular Services', purpose: 'Emergency assistance' }
      ]
    },
    {
      id: 'incident-prediction',
      name: 'Incident Prediction',
      description: 'Predictive analytics for proactive safety measures',
      icon: 'TrendingUp',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      status: 'active',
      accuracy: '88.9%',
      processingTime: '< 500ms',
      dataSources: 'Historical + Real-time',
      apiEndpoints: '16 endpoints',
      compliance: 'Predictive Ethics',
      integration: 'Prevention System',
      codeExample: `// Incident Prediction API
const predictIncident = async (contextData) => {
  const response = await fetch('/api/v1/prediction/incident', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer \${API_KEY}',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      location: contextData.area,
      timeframe: contextData.period,
      historicalIncidents: contextData.history,
      currentConditions: contextData.conditions,
      riskFactors: contextData.risks,
      timestamp: Date.now()
    })
  });
  
  return response.json();
};`,
      demoDescription: 'Predicting potential safety incidents using machine learning algorithms',
      demoMetrics: [
        { label: 'Prediction Accuracy', value: '88.9%' },
        { label: 'Risk Forecast', value: 'Low (next 24h)' },
        { label: 'Prevention Score', value: '7.2/10' },
        { label: 'Alert Threshold', value: 'Not exceeded' }
      ],
      govIntegrations: [
        { system: 'Prevention Planning', purpose: 'Proactive safety measures' },
        { system: 'Resource Allocation', purpose: 'Optimized response deployment' }
      ]
    }
  ];

  const handleModuleToggle = (moduleId) => {
    setExpandedModule(expandedModule === moduleId ? null : moduleId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>AI System Architecture - SafeGuard Tourist</title>
        <meta name="description" content="Explore SafeGuard Tourist's comprehensive AI-powered safety system with 10 core modules, real-time processing, and government integration capabilities." />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-trust/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="Brain" size={16} />
                <span>AI-Powered Safety Intelligence</span>
              </div>
              <h1 className="text-hero text-foreground mb-6">
                Advanced AI System Architecture
              </h1>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Discover how SafeGuard Tourist's 10 core AI modules work together to create an intelligent, 
                scalable, and privacy-first tourist safety ecosystem that integrates seamlessly with government systems.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="default" size="lg" iconName="Play" iconPosition="left">
                Interactive Demo
              </Button>
              <Button variant="outline" size="lg" iconName="Download" iconPosition="left">
                Technical Docs
              </Button>
              <Button variant="ghost" size="lg" iconName="Code" iconPosition="left">
                API Reference
              </Button>
            </div>
          </div>
        </section>

        {/* System Overview */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <SystemOverview />
          </div>
        </section>

        {/* Interactive Demo */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <InteractiveDemo />
          </div>
        </section>

        {/* AI Modules */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-section text-foreground mb-4">
                10 Core AI Modules
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Each module is designed for specific safety functions while maintaining seamless integration 
                and real-time processing capabilities.
              </p>
            </div>

            <div className="space-y-6">
              {aiModules?.map((module) => (
                <AIModuleCard
                  key={module.id}
                  module={module}
                  isExpanded={expandedModule === module.id}
                  onToggle={() => handleModuleToggle(module.id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <TechnicalSpecs />
          </div>
        </section>

        {/* Integration & Partnership */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-card rounded-xl p-8 shadow-elevated">
              <div className="text-center mb-8">
                <h2 className="text-section text-foreground mb-4">
                  Government Integration Ready
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Our system is designed to integrate seamlessly with existing government infrastructure 
                  while maintaining the highest standards of security and compliance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                  <Icon name="Database" size={32} className="text-primary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Data Integration
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Seamless integration with DigiLocker, Passport Seva, and other government databases 
                    while maintaining data privacy and security standards.
                  </p>
                </div>

                <div className="p-6 bg-secondary/5 border border-secondary/20 rounded-lg">
                  <Icon name="Shield" size={32} className="text-secondary mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Security Compliance
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Full compliance with GDPR, DPDP Act 2023, and government security standards 
                    including ISO 27001 and SOC 2 Type II certifications.
                  </p>
                </div>

                <div className="p-6 bg-trust/5 border border-trust/20 rounded-lg">
                  <Icon name="Zap" size={32} className="text-trust mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Real-time Processing
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Sub-second response times for emergency detection with scalable architecture 
                    supporting millions of concurrent users across multiple countries.
                  </p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button variant="default" size="lg" iconName="Calendar" iconPosition="left">
                  Schedule Technical Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-16 bg-gradient-to-r from-primary to-secondary">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Tourist Safety?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Experience the power of AI-driven safety intelligence with a personalized demonstration 
              tailored to your government's specific requirements.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg" iconName="Phone" iconPosition="left">
                Request Demo Call
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary" iconName="Download" iconPosition="left">
                Download Whitepaper
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AISystemArchitecture;