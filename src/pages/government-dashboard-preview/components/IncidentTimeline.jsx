import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const IncidentTimeline = () => {
  const [selectedIncident, setSelectedIncident] = useState(null);

  const incidents = [
    {
      id: 1,
      type: "Medical Emergency",
      location: "Red Fort, Delhi",
      tourist: "Sarah Johnson (UK)",
      timestamp: new Date(Date.now() - 1800000),
      status: "resolved",
      responseTime: "4 minutes",
      severity: "medium",
      description: "Tourist experienced chest pain during sightseeing. Emergency services contacted, ambulance dispatched.",
      actions: [
        { time: "14:32", action: "Emergency alert received", user: "System" },
        { time: "14:33", action: "Ambulance dispatched", user: "Emergency Services" },
        { time: "14:36", action: "Tourist reached hospital", user: "Ambulance Team" },
        { time: "14:45", action: "Incident resolved - stable condition", user: "Medical Team" }
      ]
    },
    {
      id: 2,
      type: "Geo-fence Breach",
      location: "Restricted Area, Agra",
      tourist: "Michael Chen (USA)",
      timestamp: new Date(Date.now() - 3600000),
      status: "resolved",
      responseTime: "2 minutes",
      severity: "low",
      description: "Tourist accidentally entered restricted archaeological zone. Security personnel guided back to safe area.",
      actions: [
        { time: "13:15", action: "Geo-fence breach detected", user: "AI System" },
        { time: "13:16", action: "Security notified", user: "System" },
        { time: "13:17", action: "Tourist contacted and guided", user: "Security Team" },
        { time: "13:18", action: "Tourist returned to safe zone", user: "Security Team" }
      ]
    },
    {
      id: 3,
      type: "Lost Tourist",
      location: "Chandni Chowk, Delhi",
      tourist: "Emma Rodriguez (Spain)",
      timestamp: new Date(Date.now() - 7200000),
      status: "resolved",
      responseTime: "8 minutes",
      severity: "medium",
      description: "Tourist reported lost in crowded market area. Local guide assistance provided through app.",
      actions: [
        { time: "12:30", action: "SOS button activated", user: "Tourist" },
        { time: "12:31", action: "Location tracked", user: "AI System" },
        { time: "12:33", action: "Local guide dispatched", user: "Tourism Board" },
        { time: "12:38", action: "Tourist found and assisted", user: "Local Guide" }
      ]
    },
    {
      id: 4,
      type: "Weather Alert",
      location: "Goa Beaches",
      tourist: "Multiple Tourists",
      timestamp: new Date(Date.now() - 10800000),
      status: "monitoring",
      responseTime: "1 minute",
      severity: "high",
      description: "Sudden weather change detected. Mass notification sent to 847 tourists in affected area.",
      actions: [
        { time: "11:45", action: "Weather alert triggered", user: "Weather API" },
        { time: "11:46", action: "Mass notification sent", user: "System" },
        { time: "11:47", action: "Shelter locations shared", user: "Tourism Board" },
        { time: "Ongoing", action: "Monitoring tourist safety", user: "Emergency Team" }
      ]
    }
  ];

  const getSeverityColor = (severity) => {
    const colors = {
      low: "text-success bg-success/10",
      medium: "text-warning bg-warning/10", 
      high: "text-error bg-error/10"
    };
    return colors?.[severity] || colors?.medium;
  };

  const getStatusColor = (status) => {
    const colors = {
      resolved: "text-success bg-success/10",
      monitoring: "text-warning bg-warning/10",
      active: "text-error bg-error/10"
    };
    return colors?.[status] || colors?.monitoring;
  };

  const getTypeIcon = (type) => {
    const icons = {
      "Medical Emergency": "Heart",
      "Geo-fence Breach": "MapPin",
      "Lost Tourist": "Search",
      "Weather Alert": "Cloud"
    };
    return icons?.[type] || "AlertTriangle";
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-government">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Incident Timeline</h3>
            <p className="text-sm text-muted-foreground">Real-time incident tracking and response</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">Auto-refresh</span>
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {incidents?.map((incident, index) => (
            <div key={incident?.id} className="relative">
              {/* Timeline Line */}
              {index !== incidents?.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
              )}
              
              <div 
                className={`flex items-start space-x-4 p-4 rounded-lg border transition-all duration-200 cursor-pointer hover:shadow-government ${
                  selectedIncident === incident?.id 
                    ? 'border-primary bg-primary/5' :'border-border bg-background hover:bg-muted/50'
                }`}
                onClick={() => setSelectedIncident(selectedIncident === incident?.id ? null : incident?.id)}
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getSeverityColor(incident?.severity)}`}>
                  <Icon name={getTypeIcon(incident?.type)} size={20} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{incident?.type}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(incident?.status)}`}>
                        {incident?.status}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {incident?.timestamp?.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Location:</span>
                      <p className="font-medium text-foreground">{incident?.location}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Tourist:</span>
                      <p className="font-medium text-foreground">{incident?.tourist}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Response Time:</span>
                      <p className="font-medium text-success">{incident?.responseTime}</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mt-2">{incident?.description}</p>

                  {/* Expanded Details */}
                  {selectedIncident === incident?.id && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <h5 className="font-medium text-foreground mb-3">Response Timeline</h5>
                      <div className="space-y-2">
                        {incident?.actions?.map((action, actionIndex) => (
                          <div key={actionIndex} className="flex items-center space-x-3 text-sm">
                            <span className="text-muted-foreground font-mono w-12">{action?.time}</span>
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-foreground">{action?.action}</span>
                            <span className="text-muted-foreground">by {action?.user}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Expand Icon */}
                <div className="flex-shrink-0">
                  <Icon 
                    name={selectedIncident === incident?.id ? "ChevronUp" : "ChevronDown"} 
                    size={20} 
                    className="text-muted-foreground"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-6 text-center">
          <button className="text-primary hover:text-primary/80 text-sm font-medium">
            Load More Incidents
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncidentTimeline;