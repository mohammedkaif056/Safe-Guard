import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const InteractiveWorldMap = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);

  const safetyData = [
    {
      id: 'rajasthan',
      name: 'Rajasthan',
      coordinates: { x: 45, y: 35 },
      stats: {
        incidentReduction: 78,
        responseTime: '4.2 min',
        touristSatisfaction: 94,
        safetyScore: 9.2
      },
      highlights: [
        'Zero major incidents in Jaipur Pink City',
        '24/7 multilingual emergency support',
        'Real-time crowd monitoring during festivals'
      ]
    },
    {
      id: 'kerala',
      name: 'Kerala',
      coordinates: { x: 42, y: 65 },
      stats: {
        incidentReduction: 85,
        responseTime: '3.8 min',
        touristSatisfaction: 96,
        safetyScore: 9.5
      },
      highlights: [
        'Backwater safety monitoring system',
        'Monsoon weather alert integration',
        'Ayurveda tourism safety protocols'
      ]
    },
    {
      id: 'goa',
      name: 'Goa',
      coordinates: { x: 40, y: 58 },
      stats: {
        incidentReduction: 72,
        responseTime: '5.1 min',
        touristSatisfaction: 91,
        safetyScore: 8.8
      },
      highlights: [
        'Beach safety geo-fencing',
        'Nightlife safety coordination',
        'Water sports incident prevention'
      ]
    },
    {
      id: 'himachal',
      name: 'Himachal Pradesh',
      coordinates: { x: 48, y: 25 },
      stats: {
        incidentReduction: 81,
        responseTime: '6.3 min',
        touristSatisfaction: 93,
        safetyScore: 9.1
      },
      highlights: [
        'Mountain trekking safety alerts',
        'Weather-based risk assessment',
        'Adventure tourism monitoring'
      ]
    },
    {
      id: 'uttarakhand',
      name: 'Uttarakhand',
      coordinates: { x: 50, y: 28 },
      stats: {
        incidentReduction: 76,
        responseTime: '5.7 min',
        touristSatisfaction: 89,
        safetyScore: 8.9
      },
      highlights: [
        'Char Dham pilgrimage safety',
        'High-altitude health monitoring',
        'Spiritual tourism protection'
      ]
    }
  ];

  return (
    <div className="bg-card rounded-xl p-8 shadow-elevated">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-3">
          Global Safety Impact Map
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore real-world safety improvements across popular tourist destinations. 
          Click on highlighted regions to see detailed impact metrics and success stories.
        </p>
      </div>
      <div className="relative">
        {/* Map Container */}
        <div className="relative w-full h-96 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden">
          {/* India Map Outline */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
          >
            {/* Simplified India outline */}
            <path
              d="M20,20 L80,20 L85,30 L80,40 L75,50 L70,60 L65,70 L60,75 L50,80 L40,78 L30,75 L25,70 L20,60 L18,50 L20,40 L22,30 Z"
              fill="#f8fafc"
              stroke="#e2e8f0"
              strokeWidth="0.5"
            />
            
            {/* Regional markers */}
            {safetyData?.map((region) => (
              <g key={region?.id}>
                <circle
                  cx={region?.coordinates?.x}
                  cy={region?.coordinates?.y}
                  r="3"
                  fill={selectedRegion?.id === region?.id ? "#EA580C" : "#059669"}
                  className="cursor-pointer transition-all duration-300 hover:r-4"
                  onClick={() => setSelectedRegion(region)}
                />
                <circle
                  cx={region?.coordinates?.x}
                  cy={region?.coordinates?.y}
                  r="6"
                  fill={selectedRegion?.id === region?.id ? "#EA580C" : "#059669"}
                  opacity="0.3"
                  className="animate-pulse cursor-pointer"
                  onClick={() => setSelectedRegion(region)}
                />
              </g>
            ))}
          </svg>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-government">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-muted-foreground">Active Destinations</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-muted-foreground">Selected</span>
              </div>
            </div>
          </div>
        </div>

        {/* Region Details Panel */}
        {selectedRegion && (
          <div className="mt-6 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-bold text-foreground">
                {selectedRegion?.name}
              </h4>
              <button
                onClick={() => setSelectedRegion(null)}
                className="p-1 hover:bg-muted rounded-full transition-colors"
              >
                <Icon name="X" size={16} />
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">
                  {selectedRegion?.stats?.incidentReduction}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Incident Reduction
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {selectedRegion?.stats?.responseTime}
                </div>
                <div className="text-sm text-muted-foreground">
                  Avg Response Time
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">
                  {selectedRegion?.stats?.touristSatisfaction}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Tourist Satisfaction
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-innovation">
                  {selectedRegion?.stats?.safetyScore}/10
                </div>
                <div className="text-sm text-muted-foreground">
                  Safety Score
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h5 className="font-semibold text-foreground mb-3">Key Achievements</h5>
              <div className="space-y-2">
                {selectedRegion?.highlights?.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-6 text-center">
          <p className="text-muted-foreground mb-4">
            Want to see SafeGuard Tourist in action at your destination?
          </p>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Request Destination Analysis
          </button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveWorldMap;