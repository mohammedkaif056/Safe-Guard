import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AIModuleCard = ({ module, isExpanded, onToggle }) => {
  const [isDemo, setIsDemo] = useState(false);

  const handleDemoToggle = () => {
    setIsDemo(!isDemo);
    if (!isDemo) {
      setTimeout(() => setIsDemo(false), 5000);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-xl transition-all duration-300 ${
      isExpanded ? 'shadow-modal' : 'shadow-government hover:shadow-elevated'
    }`}>
      {/* Header */}
      <div 
        className="p-6 cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${module.bgColor}`}>
              <Icon name={module.icon} size={24} className={module.color} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                {module.name}
              </h3>
              <p className="text-muted-foreground">
                {module.description}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {module.status === 'active' && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-sm text-success font-medium">Active</span>
              </div>
            )}
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20} 
              className="text-muted-foreground"
            />
          </div>
        </div>
      </div>
      {/* Expanded Content */}
      {isExpanded && (
        <div className="px-6 pb-6 border-t border-border">
          <div className="pt-6 space-y-6">
            {/* Technical Details */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                Technical Implementation
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Accuracy Rate:</span>
                    <span className="text-sm font-medium text-foreground">{module.accuracy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Processing Time:</span>
                    <span className="text-sm font-medium text-foreground">{module.processingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Data Sources:</span>
                    <span className="text-sm font-medium text-foreground">{module.dataSources}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">API Endpoints:</span>
                    <span className="text-sm font-medium text-foreground">{module.apiEndpoints}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Compliance:</span>
                    <span className="text-sm font-medium text-foreground">{module.compliance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Integration:</span>
                    <span className="text-sm font-medium text-foreground">{module.integration}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Example */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                API Integration Example
              </h4>
              <div className="bg-muted/50 rounded-lg p-4 font-mono text-sm">
                <pre className="text-muted-foreground whitespace-pre-wrap">
                  {module.codeExample}
                </pre>
              </div>
            </div>

            {/* Live Demo */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-semibold text-foreground">
                  Live Demonstration
                </h4>
                <Button
                  variant={isDemo ? "destructive" : "default"}
                  size="sm"
                  onClick={handleDemoToggle}
                  iconName={isDemo ? "Square" : "Play"}
                  iconPosition="left"
                >
                  {isDemo ? 'Stop Demo' : 'Start Demo'}
                </Button>
              </div>
              
              <div className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                isDemo 
                  ? 'border-primary bg-primary/5 animate-pulse' :'border-border bg-muted/30'
              }`}>
                <div className="flex items-center space-x-3 mb-2">
                  <Icon 
                    name={isDemo ? "Activity" : "Pause"} 
                    size={16} 
                    className={isDemo ? "text-primary animate-spin" : "text-muted-foreground"}
                  />
                  <span className={`text-sm font-medium ${
                    isDemo ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {isDemo ? 'Processing live data...' : 'Demo ready to start'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {module.demoDescription}
                </p>
                
                {isDemo && (
                  <div className="mt-3 space-y-2">
                    {module.demoMetrics?.map((metric, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">{metric?.label}:</span>
                        <span className="text-sm font-medium text-primary">{metric?.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Government Integration */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                Government System Integration
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {module.govIntegrations?.map((integration, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                    <Icon name="Link" size={16} className="text-trust" />
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {integration?.system}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {integration?.purpose}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIModuleCard;