import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveDemo = () => {
  const [activeDemo, setActiveDemo] = useState('emergency');
  const [isRunning, setIsRunning] = useState(false);
  const [demoData, setDemoData] = useState({});

  const demoScenarios = [
    {
      id: 'emergency',
      title: 'Emergency Detection',
      description: 'Simulate real-time emergency detection and response',
      icon: 'AlertTriangle',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      id: 'geofence',
      title: 'Geo-fence Monitoring',
      description: 'Track tourist movement and boundary violations',
      icon: 'MapPin',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      id: 'behavior',
      title: 'Behavioral Analysis',
      description: 'Analyze tourist behavior patterns for safety insights',
      icon: 'TrendingUp',
      color: 'text-trust',
      bgColor: 'bg-trust/10'
    },
    {
      id: 'crowd',
      title: 'Crowd Density',
      description: 'Monitor crowd levels and predict congestion',
      icon: 'Users',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  const mockData = {
    emergency: {
      status: 'ALERT',
      location: 'Red Fort, Delhi',
      confidence: '94%',
      responseTime: '23 seconds',
      nearbyOfficers: 3,
      embassyNotified: true,
      metrics: [
        { label: 'Detection Accuracy', value: '94.2%', trend: 'up' },
        { label: 'Response Time', value: '23s', trend: 'down' },
        { label: 'False Positives', value: '2.1%', trend: 'down' },
        { label: 'Success Rate', value: '98.7%', trend: 'up' }
      ]
    },
    geofence: {
      status: 'MONITORING',
      activeZones: 12,
      tourists: 847,
      violations: 2,
      safeZones: '94%',
      riskAreas: 3,
      metrics: [
        { label: 'Active Geo-fences', value: '12', trend: 'stable' },
        { label: 'Tourists Tracked', value: '847', trend: 'up' },
        { label: 'Boundary Violations', value: '2', trend: 'down' },
        { label: 'Coverage Area', value: '94%', trend: 'up' }
      ]
    },
    behavior: {
      status: 'ANALYZING',
      patterns: 'Normal',
      anomalies: 1,
      riskScore: 'Low',
      predictions: '96% Safe',
      insights: 5,
      metrics: [
        { label: 'Behavior Patterns', value: 'Normal', trend: 'stable' },
        { label: 'Anomaly Detection', value: '1 Alert', trend: 'down' },
        { label: 'Risk Assessment', value: 'Low', trend: 'down' },
        { label: 'Prediction Accuracy', value: '96%', trend: 'up' }
      ]
    },
    crowd: {
      status: 'OPTIMAL',
      density: 'Medium',
      capacity: '67%',
      congestion: 'Low',
      prediction: '2hrs peak',
      hotspots: 4,
      metrics: [
        { label: 'Current Density', value: 'Medium', trend: 'up' },
        { label: 'Venue Capacity', value: '67%', trend: 'up' },
        { label: 'Congestion Level', value: 'Low', trend: 'stable' },
        { label: 'Peak Prediction', value: '2hrs', trend: 'stable' }
      ]
    }
  };

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setDemoData(prev => ({
          ...prev,
          [activeDemo]: {
            ...mockData?.[activeDemo],
            lastUpdate: new Date()?.toLocaleTimeString()
          }
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isRunning, activeDemo]);

  const startDemo = () => {
    setIsRunning(true);
    setDemoData({
      [activeDemo]: {
        ...mockData?.[activeDemo],
        lastUpdate: new Date()?.toLocaleTimeString()
      }
    });
  };

  const stopDemo = () => {
    setIsRunning(false);
    setDemoData({});
  };

  const currentData = demoData?.[activeDemo] || mockData?.[activeDemo];
  const currentScenario = demoScenarios?.find(s => s?.id === activeDemo);

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      case 'stable': return 'Minus';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      case 'stable': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-elevated">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Interactive AI Demo
            </h2>
            <p className="text-muted-foreground">
              Experience real-time AI processing with live data simulation
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
              isRunning ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                isRunning ? 'bg-success animate-pulse' : 'bg-muted-foreground'
              }`}></div>
              <span className="text-sm font-medium">
                {isRunning ? 'Live Demo' : 'Demo Ready'}
              </span>
            </div>
            <Button
              variant={isRunning ? "destructive" : "default"}
              size="sm"
              onClick={isRunning ? stopDemo : startDemo}
              iconName={isRunning ? "Square" : "Play"}
              iconPosition="left"
            >
              {isRunning ? 'Stop Demo' : 'Start Demo'}
            </Button>
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Scenario Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {demoScenarios?.map((scenario) => (
            <button
              key={scenario?.id}
              onClick={() => setActiveDemo(scenario?.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                activeDemo === scenario?.id
                  ? `${scenario?.bgColor} border-current ${scenario?.color} shadow-government`
                  : 'bg-muted/30 border-border hover:border-muted-foreground'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <Icon 
                  name={scenario?.icon} 
                  size={20} 
                  className={activeDemo === scenario?.id ? scenario?.color : 'text-muted-foreground'}
                />
                <h3 className="font-semibold text-foreground">
                  {scenario?.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {scenario?.description}
              </p>
            </button>
          ))}
        </div>

        {/* Demo Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Status Panel */}
          <div className="space-y-6">
            <div className={`p-6 rounded-lg ${currentScenario?.bgColor} border border-current`}>
              <div className="flex items-center space-x-3 mb-4">
                <Icon 
                  name={currentScenario?.icon} 
                  size={24} 
                  className={currentScenario?.color}
                />
                <h3 className="text-xl font-semibold text-foreground">
                  {currentScenario?.title} Status
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Current Status</div>
                  <div className={`text-lg font-bold ${currentScenario?.color}`}>
                    {currentData?.status}
                  </div>
                </div>
                {isRunning && currentData?.lastUpdate && (
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Last Update</div>
                    <div className="text-lg font-bold text-foreground">
                      {currentData?.lastUpdate}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Key Metrics */}
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-foreground">Key Metrics</h4>
              {currentData?.metrics?.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm text-muted-foreground">{metric?.label}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">{metric?.value}</span>
                    <Icon 
                      name={getTrendIcon(metric?.trend)} 
                      size={14} 
                      className={getTrendColor(metric?.trend)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visualization Panel */}
          <div className="space-y-6">
            <div className="p-6 bg-muted/30 rounded-lg">
              <h4 className="text-lg font-semibold text-foreground mb-4">
                Real-time Visualization
              </h4>
              
              {/* Mock Chart Area */}
              <div className="h-48 bg-background rounded-lg border border-border flex items-center justify-center">
                <div className="text-center">
                  <Icon 
                    name={isRunning ? "Activity" : "BarChart3"} 
                    size={48} 
                    className={`mx-auto mb-2 ${
                      isRunning ? 'text-primary animate-pulse' : 'text-muted-foreground'
                    }`}
                  />
                  <p className="text-muted-foreground">
                    {isRunning ? 'Processing live data...' : 'Start demo to see visualization'}
                  </p>
                </div>
              </div>
            </div>

            {/* API Response */}
            <div className="p-4 bg-muted/50 rounded-lg">
              <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
                <Icon name="Code" size={16} className="mr-2" />
                API Response Sample
              </h4>
              <pre className="text-xs font-mono text-muted-foreground overflow-x-auto">
{`{
  "module": "${activeDemo}",
  "status": "${currentData?.status}",
  "timestamp": "${new Date()?.toISOString()}",
  "confidence": 0.94,
  "data": {
    "processed": true,
    "alerts": ${activeDemo === 'emergency' ? 1 : 0}
  }
}`}
              </pre>
            </div>
          </div>
        </div>

        {/* Integration Info */}
        <div className="mt-8 p-6 bg-trust/5 border border-trust/20 rounded-lg">
          <div className="flex items-start space-x-4">
            <Icon name="Info" size={20} className="text-trust mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground mb-2">
                Government Integration Ready
              </h4>
              <p className="text-muted-foreground text-sm">
                This demo showcases real capabilities that can be integrated with existing government systems including DigiLocker, Passport Seva, and emergency response networks. All data processing maintains privacy compliance and can be customized for specific regional requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemo;