import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeatureShowcase = ({ onFeatureSelect, activeFeature }) => {
  const features = [
    {
      id: 'panic-button',
      title: 'One-Touch Emergency',
      description: 'Instant connection to authorities with GPS location and user profile',
      icon: 'AlertTriangle',
      color: 'red',
      stats: '< 3 seconds response',
      demo: 'Try Emergency Button'
    },
    {
      id: 'geo-fencing',
      title: 'Smart Geo-Fencing',
      description: 'Automatic safety alerts when entering or leaving monitored zones',
      icon: 'MapPin',
      color: 'blue',
      stats: '24/7 monitoring',
      demo: 'View Boundaries'
    },
    {
      id: 'ai-assistant',
      title: 'AI Safety Assistant',
      description: 'Multi-language emergency support with cultural context awareness',
      icon: 'Bot',
      color: 'green',
      stats: '12 languages',
      demo: 'Chat with AI'
    },
    {
      id: 'offline-mode',
      title: 'Offline Emergency',
      description: 'Critical safety features work without internet connection',
      icon: 'Wifi',
      color: 'orange',
      stats: 'Works offline',
      demo: 'Test Offline'
    },
    {
      id: 'family-connect',
      title: 'Family Peace of Mind',
      description: 'Automatic check-ins and location sharing with trusted contacts',
      icon: 'Heart',
      color: 'purple',
      stats: 'Real-time updates',
      demo: 'Share Location'
    },
    {
      id: 'blockchain-id',
      title: 'Secure Identity',
      description: 'Blockchain-based identity verification for emergency situations',
      icon: 'Shield',
      color: 'indigo',
      stats: 'Bank-level security',
      demo: 'View Identity'
    }
  ];

  const getColorClasses = (color, isActive = false) => {
    const colors = {
      red: {
        bg: isActive ? 'bg-red-600' : 'bg-red-50',
        text: isActive ? 'text-white' : 'text-red-600',
        border: 'border-red-200',
        icon: isActive ? 'white' : '#DC2626'
      },
      blue: {
        bg: isActive ? 'bg-blue-600' : 'bg-blue-50',
        text: isActive ? 'text-white' : 'text-blue-600',
        border: 'border-blue-200',
        icon: isActive ? 'white' : '#2563EB'
      },
      green: {
        bg: isActive ? 'bg-green-600' : 'bg-green-50',
        text: isActive ? 'text-white' : 'text-green-600',
        border: 'border-green-200',
        icon: isActive ? 'white' : '#059669'
      },
      orange: {
        bg: isActive ? 'bg-orange-600' : 'bg-orange-50',
        text: isActive ? 'text-white' : 'text-orange-600',
        border: 'border-orange-200',
        icon: isActive ? 'white' : '#EA580C'
      },
      purple: {
        bg: isActive ? 'bg-purple-600' : 'bg-purple-50',
        text: isActive ? 'text-white' : 'text-purple-600',
        border: 'border-purple-200',
        icon: isActive ? 'white' : '#9333EA'
      },
      indigo: {
        bg: isActive ? 'bg-indigo-600' : 'bg-indigo-50',
        text: isActive ? 'text-white' : 'text-indigo-600',
        border: 'border-indigo-200',
        icon: isActive ? 'white' : '#4F46E5'
      }
    };
    return colors?.[color];
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Core Safety Features
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Experience the complete tourist safety ecosystem through our interactive mobile app simulation
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features?.map((feature) => {
          const isActive = activeFeature === feature?.id;
          const colorClasses = getColorClasses(feature?.color, isActive);
          
          return (
            <div
              key={feature?.id}
              className={`relative p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                isActive 
                  ? `${colorClasses?.bg} border-transparent shadow-lg` 
                  : `bg-white ${colorClasses?.border} hover:shadow-md`
              }`}
              onClick={() => onFeatureSelect(feature?.id)}
            >
              {/* Feature Icon */}
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                isActive ? 'bg-white/20' : colorClasses?.bg
              }`}>
                <Icon 
                  name={feature?.icon} 
                  size={24} 
                  color={colorClasses?.icon}
                />
              </div>
              {/* Feature Content */}
              <div className="space-y-3">
                <div>
                  <h3 className={`text-lg font-semibold mb-2 ${
                    isActive ? 'text-white' : 'text-gray-900'
                  }`}>
                    {feature?.title}
                  </h3>
                  <p className={`text-sm ${
                    isActive ? 'text-white/90' : 'text-gray-600'
                  }`}>
                    {feature?.description}
                  </p>
                </div>

                {/* Stats */}
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  isActive 
                    ? 'bg-white/20 text-white' 
                    : `${colorClasses?.bg} ${colorClasses?.text}`
                }`}>
                  {feature?.stats}
                </div>

                {/* Demo Button */}
                <Button
                  variant={isActive ? "outline" : "default"}
                  size="sm"
                  fullWidth
                  className={`mt-4 ${
                    isActive 
                      ? 'border-white/30 text-white hover:bg-white/10' :''
                  }`}
                >
                  {feature?.demo}
                </Button>
              </div>
              {/* Active Indicator */}
              {isActive && (
                <div className="absolute top-4 right-4">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Feature Details */}
      {activeFeature && (
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Info" size={20} color="#1E40AF" />
            <h3 className="text-lg font-semibold text-gray-900">
              How {features?.find(f => f?.id === activeFeature)?.title} Works
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">Activation</p>
              <p className="text-xs text-gray-600">User triggers feature through app interface</p>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-white font-bold text-sm">2</span>
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">Processing</p>
              <p className="text-xs text-gray-600">AI analyzes context and determines response</p>
            </div>
            
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-white font-bold text-sm">3</span>
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">Response</p>
              <p className="text-xs text-gray-600">Authorities and contacts receive alerts</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeatureShowcase;