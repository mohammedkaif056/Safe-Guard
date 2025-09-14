import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const GeoFencingDemo = () => {
  const [activeDemo, setActiveDemo] = useState('zones');

  const demoFeatures = [
    {
      id: 'zones',
      title: 'Interactive Zones',
      description: 'Click on colored zones to provide safety feedback',
      icon: 'MapPin',
      color: 'primary'
    },
    {
      id: 'feedback',
      title: 'Real-time Feedback',
      description: 'Zone colors update based on user reports',
      icon: 'MessageSquare',
      color: 'success'
    },
    {
      id: 'location',
      title: 'GPS Tracking',
      description: 'See your location and nearby zones',
      icon: 'Navigation',
      color: 'warning'
    },
    {
      id: 'persistence',
      title: 'Data Persistence',
      description: 'Feedback saved locally to prevent spam',
      icon: 'Database',
      color: 'secondary'
    }
  ];

  const zoneExamples = [
    {
      name: 'Connaught Place',
      status: 'Unsafe',
      color: 'red',
      reports: { safe: 3, caution: 2, unsafe: 5 },
      description: 'High tourist density area with mixed safety reports'
    },
    {
      name: 'Red Fort Area',
      status: 'Safe',
      color: 'green',
      reports: { safe: 8, caution: 1, unsafe: 1 },
      description: 'Well-monitored heritage site with good safety record'
    },
    {
      name: 'India Gate',
      status: 'Safe',
      color: 'green',
      reports: { safe: 12, caution: 3, unsafe: 2 },
      description: 'Popular tourist destination with excellent safety rating'
    },
    {
      name: 'Chandni Chowk',
      status: 'Caution',
      color: 'yellow',
      reports: { safe: 2, caution: 4, unsafe: 8 },
      description: 'Busy market area requiring extra vigilance'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-government">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Geo-Fencing Features</h3>
            <p className="text-sm text-muted-foreground">Interactive safety zones with real-time feedback</p>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Live Demo</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Feature Tabs */}
        <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
          {demoFeatures.map((feature) => (
            <button
              key={feature.id}
              onClick={() => setActiveDemo(feature.id)}
              className={`flex-1 flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeDemo === feature.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={feature.icon} size={16} />
              <span>{feature.title}</span>
            </button>
          ))}
        </div>

        {/* Feature Content */}
        <div className="space-y-6">
          {activeDemo === 'zones' && (
            <div>
              <h4 className="font-semibold text-foreground mb-4">Zone Examples</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {zoneExamples.map((zone, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-foreground">{zone.name}</h5>
                      <div className={`w-3 h-3 rounded-full bg-${zone.color}-500`}></div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{zone.description}</p>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-green-600">Safe:</span>
                        <span>{zone.reports.safe}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-yellow-600">Caution:</span>
                        <span>{zone.reports.caution}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-red-600">Unsafe:</span>
                        <span>{zone.reports.unsafe}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeDemo === 'feedback' && (
            <div>
              <h4 className="font-semibold text-foreground mb-4">Feedback System</h4>
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <h5 className="font-medium text-foreground mb-2">How It Works</h5>
                  <ol className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">1</span>
                      <span>User clicks on a zone or enters GPS coordinates</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">2</span>
                      <span>Feedback popup appears with safety options</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">3</span>
                      <span>Zone color updates based on feedback ratio</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">4</span>
                      <span>Data persists in localStorage to prevent spam</span>
                    </li>
                  </ol>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 border border-green-200 rounded-lg bg-green-50">
                    <div className="w-8 h-8 bg-green-500 rounded-full mx-auto mb-2"></div>
                    <span className="text-sm font-medium text-green-700">Safe Zone</span>
                    <p className="text-xs text-green-600 mt-1">Mostly positive feedback</p>
                  </div>
                  <div className="text-center p-3 border border-yellow-200 rounded-lg bg-yellow-50">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full mx-auto mb-2"></div>
                    <span className="text-sm font-medium text-yellow-700">Caution Zone</span>
                    <p className="text-xs text-yellow-600 mt-1">Mixed feedback</p>
                  </div>
                  <div className="text-center p-3 border border-red-200 rounded-lg bg-red-50">
                    <div className="w-8 h-8 bg-red-500 rounded-full mx-auto mb-2"></div>
                    <span className="text-sm font-medium text-red-700">Unsafe Zone</span>
                    <p className="text-xs text-red-600 mt-1">Mostly negative feedback</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDemo === 'location' && (
            <div>
              <h4 className="font-semibold text-foreground mb-4">GPS Integration</h4>
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Navigation" size={20} className="text-primary" />
                    <span className="font-medium text-foreground">Real-time Location Tracking</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    The system automatically detects your location and shows nearby safety zones. 
                    When you enter a zone, you'll be prompted to provide feedback.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium text-foreground mb-2">Location Features</h5>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center space-x-2">
                        <Icon name="Check" size={14} className="text-success" />
                        <span>High accuracy GPS</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Check" size={14} className="text-success" />
                        <span>Zone entry detection</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Check" size={14} className="text-success" />
                        <span>Automatic feedback prompts</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Check" size={14} className="text-success" />
                        <span>Privacy-compliant tracking</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium text-foreground mb-2">Safety Benefits</h5>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center space-x-2">
                        <Icon name="Shield" size={14} className="text-primary" />
                        <span>Proactive safety alerts</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Users" size={14} className="text-primary" />
                        <span>Community-driven insights</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="TrendingUp" size={14} className="text-primary" />
                        <span>Real-time risk assessment</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="MapPin" size={14} className="text-primary" />
                        <span>Precise location awareness</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeDemo === 'persistence' && (
            <div>
              <h4 className="font-semibold text-foreground mb-4">Data Management</h4>
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Database" size={20} className="text-primary" />
                    <span className="font-medium text-foreground">Local Storage</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    All feedback data is stored locally in your browser to ensure privacy and prevent duplicate submissions.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium text-foreground mb-2">Privacy Features</h5>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center space-x-2">
                        <Icon name="Lock" size={14} className="text-success" />
                        <span>No server-side storage</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Lock" size={14} className="text-success" />
                        <span>Local browser storage only</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Lock" size={14} className="text-success" />
                        <span>One vote per zone per device</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Lock" size={14} className="text-success" />
                        <span>Anonymous feedback system</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-4 border border-border rounded-lg">
                    <h5 className="font-medium text-foreground mb-2">Future Enhancements</h5>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-center space-x-2">
                        <Icon name="Cloud" size={14} className="text-primary" />
                        <span>Cloud database integration</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="User" size={14} className="text-primary" />
                        <span>User authentication system</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="BarChart" size={14} className="text-primary" />
                        <span>Advanced analytics dashboard</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <Icon name="Globe" size={14} className="text-primary" />
                        <span>Multi-city support</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GeoFencingDemo;
