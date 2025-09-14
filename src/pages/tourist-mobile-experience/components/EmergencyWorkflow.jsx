import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyWorkflow = ({ isActive, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const workflowSteps = [
    {
      id: 1,
      title: "Tourist Activates Emergency",
      description: "User presses panic button or triggers automatic alert",
      icon: "AlertTriangle",
      color: "red",
      duration: 1000,
      details: [
        "GPS location captured instantly",
        "User profile and medical info accessed",
        "Emergency contacts identified"
      ]
    },
    {
      id: 2,
      title: "AI Verification & Analysis",
      description: "System analyzes context and verifies emergency authenticity",
      icon: "Brain",
      color: "blue",
      duration: 2000,
      details: [
        "Voice pattern analysis for distress",
        "Location risk assessment",
        "Historical behavior comparison"
      ]
    },
    {
      id: 3,
      title: "Multi-Channel Alert Dispatch",
      description: "Simultaneous alerts sent to all relevant authorities",
      icon: "Radio",
      color: "orange",
      duration: 1500,
      details: [
        "Local police notification",
        "Tourist helpline activation",
        "Embassy/consulate alert"
      ]
    },
    {
      id: 4,
      title: "Government Dashboard Update",
      description: "Real-time incident appears on monitoring dashboard",
      icon: "Monitor",
      color: "green",
      duration: 1000,
      details: [
        "Live location tracking",
        "Resource allocation suggestions",
        "Response team coordination"
      ]
    },
    {
      id: 5,
      title: "Family & Emergency Contacts",
      description: "Trusted contacts receive immediate notifications",
      icon: "Users",
      color: "purple",
      duration: 1500,
      details: [
        "SMS and app notifications",
        "Real-time location sharing",
        "Two-way communication channel"
      ]
    },
    {
      id: 6,
      title: "Response Coordination",
      description: "All parties coordinate for rapid response",
      icon: "Shield",
      color: "indigo",
      duration: 2000,
      details: [
        "ETA calculations for responders",
        "Medical facility preparation",
        "Diplomatic support activation"
      ]
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentStep < workflowSteps?.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setIsPlaying(false);
        setCurrentStep(0);
      }
    }, workflowSteps?.[currentStep]?.duration);

    return () => clearTimeout(timer);
  }, [currentStep, isPlaying, workflowSteps]);

  const startDemo = () => {
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const stopDemo = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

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
      orange: {
        bg: isActive ? 'bg-orange-600' : 'bg-orange-50',
        text: isActive ? 'text-white' : 'text-orange-600',
        border: 'border-orange-200',
        icon: isActive ? 'white' : '#EA580C'
      },
      green: {
        bg: isActive ? 'bg-green-600' : 'bg-green-50',
        text: isActive ? 'text-white' : 'text-green-600',
        border: 'border-green-200',
        icon: isActive ? 'white' : '#059669'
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

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Emergency Response Workflow</h2>
            <p className="text-gray-600 mt-1">Complete end-to-end emergency handling in under 10 seconds</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Icon name="X" size={24} color="#374151" />
          </button>
        </div>

        {/* Demo Controls */}
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant={isPlaying ? "destructive" : "default"}
                onClick={isPlaying ? stopDemo : startDemo}
                iconName={isPlaying ? "Square" : "Play"}
                iconPosition="left"
              >
                {isPlaying ? "Stop Demo" : "Start Demo"}
              </Button>
              
              {isPlaying && (
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-sm text-gray-600">Live Simulation</span>
                </div>
              )}
            </div>

            <div className="text-right">
              <div className="text-sm text-gray-500">Total Response Time</div>
              <div className="text-2xl font-bold text-green-600">&lt; 10 seconds</div>
            </div>
          </div>
        </div>

        {/* Workflow Steps */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {workflowSteps?.map((step, index) => {
              const isCurrentStep = index === currentStep && isPlaying;
              const isCompleted = index < currentStep && isPlaying;
              const colorClasses = getColorClasses(step?.color, isCurrentStep);

              return (
                <div
                  key={step?.id}
                  className={`relative p-6 rounded-xl border-2 transition-all duration-500 ${
                    isCurrentStep 
                      ? `${colorClasses?.bg} border-transparent shadow-lg transform scale-105` 
                      : isCompleted
                      ? 'bg-green-50 border-green-200'
                      : `bg-white ${colorClasses?.border}`
                  }`}
                >
                  {/* Step Number */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      isCurrentStep 
                        ? 'bg-white/20 text-white' 
                        : isCompleted
                        ? 'bg-green-600 text-white'
                        : `${colorClasses?.bg} ${colorClasses?.text}`
                    }`}>
                      {isCompleted ? (
                        <Icon name="Check" size={16} color="white" />
                      ) : (
                        step?.id
                      )}
                    </div>

                    {/* Processing Indicator */}
                    {isCurrentStep && (
                      <div className="flex items-center space-x-1">
                        <div className="w-1 h-1 bg-white rounded-full animate-bounce" />
                        <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    )}
                  </div>
                  {/* Step Icon */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    isCurrentStep ? 'bg-white/20' : isCompleted ? 'bg-green-100' : colorClasses?.bg
                  }`}>
                    <Icon 
                      name={step?.icon} 
                      size={24} 
                      color={
                        isCurrentStep ? 'white' : 
                        isCompleted ? '#059669' : 
                        colorClasses?.icon
                      }
                    />
                  </div>
                  {/* Step Content */}
                  <div className="space-y-3">
                    <h3 className={`text-lg font-semibold ${
                      isCurrentStep ? 'text-white' : 
                      isCompleted ? 'text-green-900': 'text-gray-900'
                    }`}>
                      {step?.title}
                    </h3>
                    
                    <p className={`text-sm ${
                      isCurrentStep ? 'text-white/90' : 
                      isCompleted ? 'text-green-700': 'text-gray-600'
                    }`}>
                      {step?.description}
                    </p>

                    {/* Step Details */}
                    <div className="space-y-2">
                      {step?.details?.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center space-x-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            isCurrentStep ? 'bg-white/60' : 
                            isCompleted ? 'bg-green-500': 'bg-gray-400'
                          }`} />
                          <span className={`text-xs ${
                            isCurrentStep ? 'text-white/80' : 
                            isCompleted ? 'text-green-600': 'text-gray-500'
                          }`}>
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Duration */}
                    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      isCurrentStep 
                        ? 'bg-white/20 text-white' 
                        : isCompleted
                        ? 'bg-green-100 text-green-800'
                        : `${colorClasses?.bg} ${colorClasses?.text}`
                    }`}>
                      {step?.duration / 1000}s
                    </div>
                  </div>
                  {/* Active Step Glow */}
                  {isCurrentStep && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Progress Bar */}
          {isPlaying && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Emergency Response Progress</span>
                <span className="text-sm text-gray-500">
                  Step {currentStep + 1} of {workflowSteps?.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-red-500 to-green-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((currentStep + 1) / workflowSteps?.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmergencyWorkflow;