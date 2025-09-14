import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import MetricsCard from './components/MetricsCard';
import SafetyMap from './components/SafetyMap';
import GeoFencingDemo from './components/GeoFencingDemo';
import IncidentTimeline from './components/IncidentTimeline';
import AccessControlPanel from './components/AccessControlPanel';
import ROIMetrics from './components/ROIMetrics';

const GovernmentDashboardPreview = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLiveMode, setIsLiveMode] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const quickActions = [
    {
      title: "Emergency Alert",
      description: "Broadcast emergency notifications",
      icon: "AlertTriangle",
      color: "error",
      action: "alert"
    },
    {
      title: "Generate Report",
      description: "Create safety analytics report",
      icon: "FileText",
      color: "primary",
      action: "report"
    },
    {
      title: "System Settings",
      description: "Configure monitoring parameters",
      icon: "Settings",
      color: "secondary",
      action: "settings"
    },
    {
      title: "Export Data",
      description: "Download safety metrics data",
      icon: "Download",
      color: "success",
      action: "export"
    }
  ];

  const navigationLinks = [
    { path: '/interactive-demo-landing', label: 'Interactive Demo', icon: 'Play' },
    { path: '/ai-system-architecture', label: 'AI Architecture', icon: 'Brain' },
    { path: '/tourist-mobile-experience', label: 'Mobile Experience', icon: 'Smartphone' },
    { path: '/privacy-compliance-center', label: 'Privacy Center', icon: 'Shield' },
    { path: '/community-safety-hub', label: 'Safety Hub', icon: 'Users' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <main className="pt-16">
        {/* Dashboard Header */}
        <div className="bg-card border-b border-border shadow-government">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-government">
                    <Icon name="BarChart3" size={24} color="white" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-foreground">Government Safety Dashboard</h1>
                    <p className="text-muted-foreground">Real-time tourist safety monitoring & oversight</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${isLiveMode ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`}></div>
                    <span className="text-muted-foreground">
                      {isLiveMode ? 'Live Mode' : 'Demo Mode'} • Last updated: {currentTime?.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Button
                  variant={isLiveMode ? "outline" : "default"}
                  size="sm"
                  onClick={() => setIsLiveMode(!isLiveMode)}
                >
                  <Icon name={isLiveMode ? "Pause" : "Play"} size={16} />
                  {isLiveMode ? 'Pause Updates' : 'Resume Live'}
                </Button>
                <Button variant="default" size="sm" className="pulse-subtle">
                  <Icon name="Zap" size={16} />
                  Emergency Mode
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          {/* Key Metrics */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-foreground">Key Safety Metrics</h2>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="RefreshCw" size={16} />
                <span>Auto-refresh every 30s</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Active Tourists"
                value="5,926"
                change="+12.5%"
                changeType="positive"
                icon="Users"
                color="primary"
              />
              <MetricsCard
                title="Safety Incidents Resolved"
                value="847"
                change="+8.3%"
                changeType="positive"
                icon="Shield"
                color="success"
              />
              <MetricsCard
                title="Avg Response Time"
                value="3.2 min"
                change="-15.2%"
                changeType="positive"
                icon="Clock"
                color="secondary"
              />
              <MetricsCard
                title="Geo-fence Breaches"
                value="23"
                change="-42.1%"
                changeType="positive"
                icon="MapPin"
                color="warning"
              />
            </div>
          </section>

          {/* Safety Map */}
          <section>
            <SafetyMap />
          </section>

          {/* Geo-Fencing Demo */}
          <section>
            <GeoFencingDemo />
          </section>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Incident Timeline */}
            <IncidentTimeline />

            {/* Quick Actions */}
            <div className="bg-card border border-border rounded-lg shadow-government">
              <div className="p-6 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
                <p className="text-sm text-muted-foreground">Emergency controls and system management</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {quickActions?.map((action, index) => (
                    <button
                      key={index}
                      className="flex items-center space-x-4 p-4 bg-background border border-border rounded-lg hover:shadow-government transition-all duration-200 text-left"
                    >
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        action?.color === 'error' ? 'bg-error text-error-foreground' :
                        action?.color === 'success' ? 'bg-success text-success-foreground' :
                        action?.color === 'secondary' ? 'bg-secondary text-secondary-foreground' :
                        'bg-primary text-primary-foreground'
                      }`}>
                        <Icon name={action?.icon} size={20} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{action?.title}</h4>
                        <p className="text-sm text-muted-foreground">{action?.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Access Control Panel */}
          <section>
            <AccessControlPanel />
          </section>

          {/* ROI Metrics */}
          <section>
            <ROIMetrics />
          </section>

          {/* Navigation to Other Sections */}
          <section className="bg-card border border-border rounded-lg shadow-government">
            <div className="p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Explore SafeGuard Tourist Platform</h3>
              <p className="text-sm text-muted-foreground">Discover other components of our comprehensive safety ecosystem</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {navigationLinks?.map((link) => (
                  <Link
                    key={link?.path}
                    to={link?.path}
                    className="flex items-center space-x-3 p-4 bg-background border border-border rounded-lg hover:shadow-government hover:border-primary transition-all duration-200"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={link?.icon} size={20} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{link?.label}</h4>
                      <p className="text-sm text-muted-foreground">Explore features</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* System Status Footer */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-government">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-foreground">All Systems Operational</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Uptime: 99.97% • Last incident: 12 days ago
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>© {new Date()?.getFullYear()} SafeGuard Tourist</span>
                <span>•</span>
                <span>Government Dashboard v2.1.0</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GovernmentDashboardPreview;