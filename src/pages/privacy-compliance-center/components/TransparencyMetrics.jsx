import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const TransparencyMetrics = () => {
  const [activeMetric, setActiveMetric] = useState('privacy');
  const [animatedValues, setAnimatedValues] = useState({});

  // Mock real-time data
  const privacyMetrics = [
    { month: 'Jan', anonymization: 99.8, consent: 98.5, deletion: 100 },
    { month: 'Feb', anonymization: 99.9, consent: 98.7, deletion: 100 },
    { month: 'Mar', anonymization: 99.7, consent: 98.9, deletion: 100 },
    { month: 'Apr', anonymization: 99.9, consent: 99.1, deletion: 100 },
    { month: 'May', anonymization: 99.8, consent: 99.3, deletion: 100 },
    { month: 'Jun', anonymization: 99.9, consent: 99.2, deletion: 100 }
  ];

  const incidentData = [
    { type: 'Security Alerts', count: 0, color: '#10B981' },
    { type: 'Privacy Breaches', count: 0, color: '#059669' },
    { type: 'Data Leaks', count: 0, color: '#047857' },
    { type: 'Unauthorized Access', count: 0, color: '#065F46' }
  ];

  const responseTimeData = [
    { category: 'Data Requests', time: 2.3, target: 24 },
    { category: 'Consent Updates', time: 0.8, target: 2 },
    { category: 'Deletion Requests', time: 12.5, target: 24 },
    { category: 'Incident Response', time: 8.2, target: 15 }
  ];

  const realTimeStats = {
    activeUsers: 15847,
    dataProcessed: '2.3TB',
    consentRate: 98.7,
    anonymizationRate: 99.9,
    incidentCount: 0,
    responseTime: '8.2min'
  };

  // Animate numbers on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValues(realTimeStats);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const metricCategories = [
    {
      id: 'privacy',
      title: 'Privacy Compliance',
      icon: 'Shield',
      description: 'Real-time privacy protection metrics'
    },
    {
      id: 'incidents',
      title: 'Security Incidents',
      icon: 'AlertTriangle',
      description: 'Security incident tracking and response'
    },
    {
      id: 'response',
      title: 'Response Times',
      icon: 'Clock',
      description: 'Data request and incident response metrics'
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-section font-bold text-foreground mb-4">
            Real-Time Transparency Metrics
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Live dashboard showcasing our commitment to transparency through real-time privacy metrics, security monitoring, and compliance tracking.
          </p>
        </div>

        {/* Real-time Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="Users" size={16} color="var(--color-primary)" />
            </div>
            <div className="text-lg font-bold text-foreground">
              {animatedValues?.activeUsers?.toLocaleString() || '0'}
            </div>
            <div className="text-xs text-muted-foreground">Active Users</div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="Database" size={16} color="var(--color-secondary)" />
            </div>
            <div className="text-lg font-bold text-foreground">
              {animatedValues?.dataProcessed || '0TB'}
            </div>
            <div className="text-xs text-muted-foreground">Data Processed</div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="CheckCircle" size={16} color="var(--color-success)" />
            </div>
            <div className="text-lg font-bold text-foreground">
              {animatedValues?.consentRate || '0'}%
            </div>
            <div className="text-xs text-muted-foreground">Consent Rate</div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-trust/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="EyeOff" size={16} color="var(--color-trust)" />
            </div>
            <div className="text-lg font-bold text-foreground">
              {animatedValues?.anonymizationRate || '0'}%
            </div>
            <div className="text-xs text-muted-foreground">Anonymization</div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-error/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="AlertTriangle" size={16} color="var(--color-error)" />
            </div>
            <div className="text-lg font-bold text-foreground">
              {animatedValues?.incidentCount || '0'}
            </div>
            <div className="text-xs text-muted-foreground">Incidents</div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 text-center">
            <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Icon name="Clock" size={16} color="var(--color-warning)" />
            </div>
            <div className="text-lg font-bold text-foreground">
              {animatedValues?.responseTime || '0min'}
            </div>
            <div className="text-xs text-muted-foreground">Avg Response</div>
          </div>
        </div>

        {/* Metric Category Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {metricCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveMetric(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeMetric === category?.id
                  ? 'bg-primary text-primary-foreground shadow-government'
                  : 'bg-card text-muted-foreground hover:text-foreground hover:bg-muted border border-border'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span className="text-sm">{category?.title}</span>
            </button>
          ))}
        </div>

        {/* Metric Visualization */}
        <div className="bg-card border border-border rounded-xl p-8">
          {activeMetric === 'privacy' && (
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">Privacy Compliance Trends</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={privacyMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" domain={[95, 100]} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="anonymization" 
                      stroke="var(--color-primary)" 
                      strokeWidth={2}
                      name="Anonymization Rate (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="consent" 
                      stroke="var(--color-secondary)" 
                      strokeWidth={2}
                      name="Consent Compliance (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="deletion" 
                      stroke="var(--color-success)" 
                      strokeWidth={2}
                      name="Deletion Success (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeMetric === 'incidents' && (
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">Security Incident Overview</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={incidentData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        dataKey="count"
                        label={({ type }) => type}
                      >
                        {incidentData?.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry?.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {incidentData?.map((incident, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: incident?.color }}
                        ></div>
                        <span className="text-foreground">{incident?.type}</span>
                      </div>
                      <span className="font-semibold text-success">{incident?.count}</span>
                    </div>
                  ))}
                  <div className="mt-6 p-4 bg-success/5 border border-success/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                      <span className="font-medium text-success">Zero Incidents</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      No security incidents recorded in the last 12 months
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeMetric === 'response' && (
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">Response Time Performance</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="category" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--color-popover)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="time" fill="var(--color-primary)" name="Actual Time (hours)" />
                    <Bar dataKey="target" fill="var(--color-muted)" name="Target Time (hours)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* Live Status Indicator */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Live Data - Updated every 30 seconds</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransparencyMetrics;