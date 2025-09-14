import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';

import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import PhoneMockup from './components/PhoneMockup';
import AppScreen from './components/AppScreen';
import FeatureShowcase from './components/FeatureShowcase';
import TestimonialCarousel from './components/TestimonialCarousel';
import EmergencyWorkflow from './components/EmergencyWorkflow';
import TechnicalSpecs from './components/TechnicalSpecs';

const TouristMobileExperience = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [activeFeature, setActiveFeature] = useState('panic-button');
  const [showWorkflow, setShowWorkflow] = useState(false);

  const handleScreenChange = (screen) => {
    setCurrentScreen(screen);
  };

  const handleEmergencyActivation = () => {
    setIsEmergencyActive(true);
    setTimeout(() => {
      setIsEmergencyActive(false);
      setShowWorkflow(true);
    }, 3000);
  };

  const downloadStats = [
    { label: 'App Downloads', value: '2.5M+', icon: 'Download' },
    { label: 'Countries Supported', value: '45+', icon: 'Globe' },
    { label: 'Emergency Responses', value: '12,847', icon: 'Shield' },
    { label: 'Tourist Safety Score', value: '9.8/10', icon: 'Star' }
  ];

  const appFeatures = [
    {
      title: 'Instant Emergency Response',
      description: 'One-touch panic button connects you to local authorities within 3 seconds',
      icon: 'AlertTriangle',
      color: 'red'
    },
    {
      title: 'Smart Location Monitoring',
      description: 'AI-powered geo-fencing alerts you about safe and unsafe areas',
      icon: 'MapPin',
      color: 'blue'
    },
    {
      title: 'Offline Emergency Mode',
      description: 'Critical safety features work even without internet connection',
      icon: 'Wifi',
      color: 'orange'
    },
    {
      title: 'Family Peace of Mind',
      description: 'Automatic check-ins and real-time location sharing with loved ones',
      icon: 'Heart',
      color: 'green'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  <Icon name="Smartphone" size={16} className="mr-2" />
                  Mobile App Experience
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Your Personal
                  <span className="text-blue-600 block">Safety Guardian</span>
                  in Your Pocket
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed">
                  Experience the complete SafeGuard Tourist mobile app through our interactive simulation. 
                  From one-touch emergency response to AI-powered safety recommendations, discover how 
                  technology keeps you safe while exploring India.
                </p>
              </div>

              {/* Download Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {downloadStats?.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Icon name={stat?.icon} size={16} color="#2563EB" />
                    </div>
                    <div className="text-lg font-bold text-gray-900">{stat?.value}</div>
                    <div className="text-xs text-gray-600">{stat?.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="default" 
                  size="lg"
                  iconName="Play"
                  iconPosition="left"
                  className="pulse-subtle"
                  onClick={() => setShowWorkflow(true)}
                >
                  Watch Emergency Demo
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  iconName="Download"
                  iconPosition="left"
                >
                  Download App
                </Button>
              </div>
            </div>

            {/* Phone Mockup */}
            <div className="flex justify-center lg:justify-end">
              <PhoneMockup
                currentScreen={
                  <AppScreen
                    screenType={currentScreen}
                    onNavigate={handleScreenChange}
                    onEmergency={handleEmergencyActivation}
                  />
                }
                isEmergencyActive={isEmergencyActive}
              />
            </div>
          </div>
        </div>
      </section>
      {/* App Features Overview */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why 2.5M+ Tourists Trust SafeGuard
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our mobile app combines cutting-edge AI, real-time monitoring, and instant emergency response 
              to create the most comprehensive tourist safety solution available.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {appFeatures?.map((feature, index) => (
              <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                  feature?.color === 'red' ? 'bg-red-100' :
                  feature?.color === 'blue' ? 'bg-blue-100' :
                  feature?.color === 'orange' ? 'bg-orange-100' : 'bg-green-100'
                }`}>
                  <Icon 
                    name={feature?.icon} 
                    size={28} 
                    color={
                      feature?.color === 'red' ? '#DC2626' :
                      feature?.color === 'blue' ? '#2563EB' :
                      feature?.color === 'orange' ? '#EA580C' : '#059669'
                    }
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature?.title}</h3>
                <p className="text-gray-600">{feature?.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Interactive Feature Showcase */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <FeatureShowcase 
            onFeatureSelect={setActiveFeature}
            activeFeature={activeFeature}
          />
        </div>
      </section>
      {/* Testimonials */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <TestimonialCarousel />
        </div>
      </section>
      {/* Technical Specifications */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <TechnicalSpecs />
        </div>
      </section>
      {/* App Store Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold text-white">
                Ready to Travel Safely?
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Join millions of tourists who trust SafeGuard for their safety. 
                Download now and get instant access to emergency features.
              </p>
            </div>

            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center space-x-3 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                <Icon name="Smartphone" size={24} color="white" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors cursor-pointer">
                <Icon name="Play" size={24} color="white" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-white rounded-xl p-6 inline-block">
              <div className="text-center space-y-3">
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center mx-auto">
                  <Icon name="QrCode" size={48} color="#374151" />
                </div>
                <p className="text-sm text-gray-600">Scan to download</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Navigation to Other Pages */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Explore More SafeGuard Features
            </h2>
            <p className="text-gray-600">
              Discover how our complete ecosystem protects tourists at every level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link 
              to="/"
              className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon name="Play" size={24} color="#2563EB" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    Interactive Demo
                  </h3>
                  <p className="text-sm text-gray-600">Live safety simulation</p>
                </div>
              </div>
              <p className="text-gray-600">
                Experience real-time safety monitoring and emergency response simulation
              </p>
            </Link>

            <Link 
              to="/government-dashboard-preview"
              className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Icon name="BarChart3" size={24} color="#059669" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                    Government Dashboard
                  </h3>
                  <p className="text-sm text-gray-600">Authority monitoring</p>
                </div>
              </div>
              <p className="text-gray-600">
                See how government agencies monitor and respond to tourist safety incidents
              </p>
            </Link>

            <Link 
              to="/ai-system-architecture"
              className="group bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Icon name="Brain" size={24} color="#9333EA" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    AI Architecture
                  </h3>
                  <p className="text-sm text-gray-600">Intelligent systems</p>
                </div>
              </div>
              <p className="text-gray-600">
                Explore the AI and machine learning systems powering tourist safety
              </p>
            </Link>
          </div>
        </div>
      </section>
      {/* Emergency Workflow Modal */}
      <EmergencyWorkflow 
        isActive={showWorkflow}
        onClose={() => setShowWorkflow(false)}
      />
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={24} color="white" />
                </div>
                <div>
                  <div className="text-xl font-bold">SafeGuard</div>
                  <div className="text-sm text-gray-400">Tourist</div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                AI-powered tourist safety platform protecting travelers worldwide through intelligent monitoring and instant emergency response.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <div className="space-y-2">
                <Link to="/" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Interactive Demo
                </Link>
                <Link to="/ai-system-architecture" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  AI Architecture
                </Link>
                <Link to="/government-dashboard-preview" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Government Dashboard
                </Link>
              </div>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <div className="space-y-2">
                <Link to="/privacy-compliance-center" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Privacy & Compliance
                </Link>
                <Link to="/community-safety-hub" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  Safety Hub
                </Link>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors text-sm">
                  API Documentation
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Emergency: 1800-SAFEGUARD</p>
                <p>Support: help@safeguardtourist.com</p>
                <p>Partnership: partners@safeguardtourist.com</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date()?.getFullYear()} SafeGuard Tourist. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Icon name="Twitter" size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Icon name="Linkedin" size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Icon name="Github" size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TouristMobileExperience;