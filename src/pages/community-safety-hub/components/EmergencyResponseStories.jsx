import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const EmergencyResponseStories = () => {
  const [selectedStory, setSelectedStory] = useState(0);

  const emergencyStories = [
    {
      id: 1,
      title: "Medical Emergency in Remote Himachal",
      type: "Medical Emergency",
      location: "Manali, Himachal Pradesh",
      responseTime: "4.2 minutes",
      outcome: "Successful",
      severity: "High",
      timeline: [
        {
          time: "00:00",
          event: "Tourist panic button activated",
          actor: "German tourist (Hans Mueller)",
          status: "alert"
        },
        {
          time: "00:15",
          event: "AI verifies emergency authenticity",
          actor: "SafeGuard AI System",
          status: "processing"
        },
        {
          time: "00:45",
          event: "Local emergency services notified",
          actor: "Automated Alert System",
          status: "dispatched"
        },
        {
          time: "01:30",
          event: "German Embassy informed",
          actor: "Diplomatic Alert System",
          status: "notified"
        },
        {
          time: "02:15",
          event: "Medical team reaches location",
          actor: "Local Emergency Services",
          status: "onsite"
        },
        {
          time: "04:20",
          event: "Tourist stabilized and transported",
          actor: "Medical Team",
          status: "resolved"
        }
      ],
      description: `A 45-year-old German tourist experienced severe altitude sickness during a trek near Manali. The SafeGuard Tourist panic button triggered an immediate response chain, coordinating local medical services with embassy notification.`,
      keyActions: [
        "GPS location shared with emergency services",
        "Medical history accessed from secure profile",
        "German Embassy notified automatically",
        "Local hospital prepared for incoming patient",
        "Family in Germany informed via secure channel"
      ],
      impact: {
        liveSaved: true,
        responseImprovement: "65% faster than traditional methods",
        coordinationEfficiency: "4 agencies coordinated seamlessly",
        diplomaticValue: "Enhanced Germany-India tourism relations"
      }
    },
    {
      id: 2,
      title: "Solo Female Traveler Safety Alert",
      type: "Personal Safety",
      location: "Pushkar, Rajasthan",
      responseTime: "2.8 minutes",
      outcome: "Successful",
      severity: "Medium",
      timeline: [
        {
          time: "00:00",
          event: "Geo-fence violation detected",
          actor: "AI Monitoring System",
          status: "alert"
        },
        {
          time: "00:20",
          event: "Tourist contacted via app",
          actor: "Automated Safety Check",
          status: "contact"
        },
        {
          time: "00:45",
          event: "No response - escalation triggered",
          actor: "Safety Protocol System",
          status: "escalated"
        },
        {
          time: "01:15",
          event: "Local police patrol dispatched",
          actor: "Emergency Coordination",
          status: "dispatched"
        },
        {
          time: "02:30",
          event: "Tourist located and assisted",
          actor: "Local Police",
          status: "contact"
        },
        {
          time: "02:50",
          event: "Safety confirmed, incident closed",
          actor: "SafeGuard System",
          status: "resolved"
        }
      ],
      description: `A solo female traveler from the UK wandered into an unsafe area after dark in Pushkar. The geo-fencing system detected the violation and initiated safety protocols when she didn't respond to automated check-ins.`,
      keyActions: [
        "Real-time location tracking activated",
        "Automated safety check-in attempted",
        "Local police patrol redirected to area",
        "Tourist safely escorted to accommodation",
        "Safety education provided for future travel"
      ],
      impact: {
        liveSaved: false,
        responseImprovement: "Prevented potential incident",
        coordinationEfficiency: "Police response optimized",
        diplomaticValue: "Enhanced UK tourist confidence"
      }
    },
    {
      id: 3,
      title: "Family Separation During Festival",
      type: "Crowd Management",
      location: "Varanasi, Uttar Pradesh",
      responseTime: "1.5 minutes",
      outcome: "Successful",
      severity: "Low",
      timeline: [
        {
          time: "00:00",
          event: "Child separation alert triggered",
          actor: "Family Safety System",
          status: "alert"
        },
        {
          time: "00:30",
          event: "Crowd density analysis initiated",
          actor: "AI Crowd Monitoring",
          status: "processing"
        },
        {
          time: "00:45",
          event: "Safe reunion path calculated",
          actor: "Navigation AI",
          status: "guidance"
        },
        {
          time: "01:00",
          event: "Local volunteers mobilized",
          actor: "Community Network",
          status: "assistance"
        },
        {
          time: "01:30",
          event: "Family reunited successfully",
          actor: "Community Volunteers",
          status: "resolved"
        }
      ],
      description: `An Australian family with two young children got separated during the evening Ganga Aarti ceremony in Varanasi. The family safety feature immediately detected the separation and coordinated a quick reunion.`,
      keyActions: [
        "Real-time family member tracking",
        "Crowd flow analysis for safe paths",
        "Local volunteer network activated",
        "Multi-language communication support",
        "Post-incident family safety briefing"
      ],
      impact: {
        liveSaved: false,
        responseImprovement: "90% faster than manual search",
        coordinationEfficiency: "Community network engaged",
        diplomaticValue: "Positive family travel experience"
      }
    },
    {
      id: 4,
      title: "Weather Emergency Evacuation",
      type: "Natural Disaster",
      location: "Kedarnath, Uttarakhand",
      responseTime: "12 minutes",
      outcome: "Successful",
      severity: "High",
      timeline: [
        {
          time: "00:00",
          event: "Severe weather alert received",
          actor: "Weather Monitoring System",
          status: "alert"
        },
        {
          time: "02:00",
          event: "Tourist locations identified",
          actor: "GPS Tracking System",
          status: "mapping"
        },
        {
          time: "03:30",
          event: "Evacuation routes calculated",
          actor: "Emergency Planning AI",
          status: "planning"
        },
        {
          time: "05:00",
          event: "Mass notification sent",
          actor: "Alert Broadcasting System",
          status: "notification"
        },
        {
          time: "08:00",
          event: "Evacuation coordination begins",
          actor: "Emergency Services",
          status: "evacuation"
        },
        {
          time: "12:00",
          event: "All tourists safely evacuated",
          actor: "Coordinated Response Team",
          status: "resolved"
        }
      ],
      description: `A sudden weather emergency threatened 200+ tourists in the Kedarnath region. SafeGuard Tourist's weather integration system enabled rapid identification and evacuation of all tourists before conditions became dangerous.`,
      keyActions: [
        "Real-time weather data integration",
        "Tourist location mapping across region",
        "Multi-language emergency notifications",
        "Evacuation route optimization",
        "Embassy notifications for international tourists"
      ],
      impact: {
        liveSaved: true,
        responseImprovement: "Prevented potential casualties",
        coordinationEfficiency: "200+ tourists evacuated safely",
        diplomaticValue: "International crisis prevention"
      }
    }
  ];

  const currentStory = emergencyStories?.[selectedStory];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'High': return 'text-error';
      case 'Medium': return 'text-warning';
      case 'Low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'alert': return 'AlertTriangle';
      case 'processing': return 'Loader';
      case 'dispatched': return 'Send';
      case 'notified': return 'Bell';
      case 'onsite': return 'MapPin';
      case 'contact': return 'Phone';
      case 'escalated': return 'ArrowUp';
      case 'guidance': return 'Navigation';
      case 'assistance': return 'Users';
      case 'mapping': return 'Map';
      case 'planning': return 'Route';
      case 'notification': return 'Megaphone';
      case 'evacuation': return 'Move';
      case 'resolved': return 'CheckCircle';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'alert': return 'text-error';
      case 'processing': return 'text-warning';
      case 'resolved': return 'text-success';
      default: return 'text-primary';
    }
  };

  return (
    <div className="bg-card rounded-xl p-8 shadow-elevated">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-3">
          Emergency Response Success Stories
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Real emergency situations where SafeGuard Tourist's coordinated response system 
          made the difference between crisis and successful resolution.
        </p>
      </div>
      {/* Story Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {emergencyStories?.map((story, index) => (
          <button
            key={story?.id}
            onClick={() => setSelectedStory(index)}
            className={`p-4 rounded-lg text-left transition-all duration-200 ${
              selectedStory === index
                ? 'bg-primary text-primary-foreground shadow-government'
                : 'bg-muted hover:bg-muted/80'
            }`}
          >
            <div className="text-sm font-medium mb-1">{story?.type}</div>
            <div className="text-xs opacity-80">{story?.location}</div>
            <div className={`text-xs mt-2 ${
              selectedStory === index ? 'text-primary-foreground/80' : getSeverityColor(story?.severity)
            }`}>
              {story?.severity} Priority
            </div>
          </button>
        ))}
      </div>
      {/* Main Story Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Story Overview */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-6 border border-primary/20">
            <h4 className="text-xl font-bold text-foreground mb-4">{currentStory?.title}</h4>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Type</span>
                <span className="text-sm font-medium text-foreground">{currentStory?.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Location</span>
                <span className="text-sm font-medium text-foreground">{currentStory?.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Response Time</span>
                <span className="text-sm font-medium text-success">{currentStory?.responseTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Severity</span>
                <span className={`text-sm font-medium ${getSeverityColor(currentStory?.severity)}`}>
                  {currentStory?.severity}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Outcome</span>
                <span className="text-sm font-medium text-success flex items-center space-x-1">
                  <Icon name="CheckCircle" size={14} />
                  <span>{currentStory?.outcome}</span>
                </span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {currentStory?.description}
            </p>
          </div>

          {/* Key Actions */}
          <div className="bg-success/5 border border-success/20 rounded-lg p-4">
            <h5 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
              <Icon name="CheckSquare" size={16} className="text-success" />
              <span>Key Actions Taken</span>
            </h5>
            <div className="space-y-2">
              {currentStory?.keyActions?.map((action, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Icon name="ArrowRight" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg p-6 shadow-government">
            <h5 className="font-semibold text-foreground mb-6 flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-primary" />
              <span>Emergency Response Timeline</span>
            </h5>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-muted"></div>

              {/* Timeline Events */}
              <div className="space-y-6">
                {currentStory?.timeline?.map((event, index) => (
                  <div key={index} className="relative flex items-start space-x-4">
                    {/* Timeline Dot */}
                    <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                      event?.status === 'resolved' ? 'bg-success' :
                      event?.status === 'alert' ? 'bg-error' :
                      event?.status === 'processing' ? 'bg-warning' : 'bg-primary'
                    }`}>
                      <Icon 
                        name={getStatusIcon(event?.status)} 
                        size={14} 
                        color="white"
                        className={event?.status === 'processing' ? 'animate-spin' : ''}
                      />
                    </div>

                    {/* Event Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-3 mb-1">
                        <span className="text-sm font-medium text-foreground">
                          {event?.time}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          event?.status === 'resolved' ? 'bg-success/10 text-success' :
                          event?.status === 'alert' ? 'bg-error/10 text-error' :
                          event?.status === 'processing' ? 'bg-warning/10 text-warning' : 'bg-primary/10 text-primary'
                        }`}>
                          {event?.status}
                        </span>
                      </div>
                      <p className="text-sm text-foreground mb-1">{event?.event}</p>
                      <p className="text-xs text-muted-foreground">{event?.actor}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Impact Metrics */}
          <div className="mt-6 bg-gradient-to-r from-success/5 to-primary/5 rounded-lg p-6 border border-success/20">
            <h5 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
              <Icon name="TrendingUp" size={16} className="text-success" />
              <span>Impact & Outcomes</span>
            </h5>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={currentStory?.impact?.liveSaved ? "Heart" : "Shield"} 
                    size={16} 
                    className={currentStory?.impact?.liveSaved ? "text-error" : "text-success"} 
                  />
                  <span className="text-sm text-foreground">
                    {currentStory?.impact?.liveSaved ? "Life-saving intervention" : "Safety incident prevented"}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Zap" size={16} className="text-primary" />
                  <span className="text-sm text-foreground">{currentStory?.impact?.responseImprovement}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Icon name="Users" size={16} className="text-secondary" />
                  <span className="text-sm text-foreground">{currentStory?.impact?.coordinationEfficiency}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Icon name="Globe" size={16} className="text-innovation" />
                  <span className="text-sm text-foreground">{currentStory?.impact?.diplomaticValue}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyResponseStories;