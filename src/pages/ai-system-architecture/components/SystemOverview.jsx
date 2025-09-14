import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SystemOverview = () => {
  const [activeFlow, setActiveFlow] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  const dataFlows = [
    {
      id: 1,
      title: "Tourist Mobile Input",
      description: "Real-time location, biometric data, and emergency signals",
      icon: "Smartphone",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      id: 2,
      title: "AI Processing Layer",
      description: "10 core modules analyze patterns and detect anomalies",
      icon: "Brain",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      id: 3,
      title: "Blockchain Verification",
      description: "Identity validation and privacy-preserving data handling",
      icon: "Shield",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      id: 4,
      title: "Government Dashboard",
      description: "Real-time monitoring and emergency response coordination",
      icon: "BarChart3",
      color: "text-trust",
      bgColor: "bg-trust/10"
    }
  ];

  useEffect(() => {
    if (isAnimating) {
      const interval = setInterval(() => {
        setActiveFlow((prev) => (prev + 1) % dataFlows?.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isAnimating, dataFlows?.length]);

  return (
    <div className="bg-card rounded-xl p-8 shadow-elevated">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          System Architecture Overview
        </h2>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          A comprehensive AI-powered safety ecosystem connecting tourists, authorities, and emergency services through intelligent data processing and real-time monitoring.
        </p>
      </div>
      {/* Interactive Flow Diagram */}
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dataFlows?.map((flow, index) => (
            <div
              key={flow?.id}
              className={`relative p-6 rounded-lg border-2 transition-all duration-500 cursor-pointer ${
                activeFlow === index
                  ? `${flow?.bgColor} border-current ${flow?.color} shadow-government`
                  : 'bg-muted/50 border-border hover:border-muted-foreground'
              }`}
              onClick={() => {
                setActiveFlow(index);
                setIsAnimating(false);
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                  activeFlow === index ? flow?.bgColor : 'bg-muted'
                }`}>
                  <Icon 
                    name={flow?.icon} 
                    size={32} 
                    className={activeFlow === index ? flow?.color : 'text-muted-foreground'}
                  />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {flow?.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {flow?.description}
                </p>
              </div>

              {/* Connection Arrow */}
              {index < dataFlows?.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <Icon 
                    name="ArrowRight" 
                    size={24} 
                    className={`${
                      activeFlow === index || activeFlow === index + 1
                        ? 'text-primary animate-pulse' :'text-muted-foreground'
                    }`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Animation Control */}
        <div className="flex justify-center items-center space-x-4">
          <button
            onClick={() => setIsAnimating(!isAnimating)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isAnimating
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            <Icon 
              name={isAnimating ? "Pause" : "Play"} 
              size={16} 
              className="mr-2"
            />
            {isAnimating ? 'Pause Animation' : 'Start Animation'}
          </button>
          
          <div className="flex space-x-2">
            {dataFlows?.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveFlow(index);
                  setIsAnimating(false);
                }}
                className={`w-3 h-3 rounded-full transition-colors ${
                  activeFlow === index ? 'bg-primary' : 'bg-muted-foreground'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Technical Specifications */}
      <div className="mt-8 p-6 bg-muted/30 rounded-lg">
        <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Settings" size={20} className="mr-2" />
          Technical Specifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3">
            <Icon name="Zap" size={16} className="text-warning" />
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">Processing Speed:</strong> &lt;100ms response time
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">Security:</strong> End-to-end encryption
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="Globe" size={16} className="text-trust" />
            <span className="text-sm text-muted-foreground">
              <strong className="text-foreground">Coverage:</strong> 50+ countries supported
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemOverview;