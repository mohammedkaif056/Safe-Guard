import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const ROIMetrics = () => {
  const [selectedMetric, setSelectedMetric] = useState('cost-savings');

  const costSavingsData = [
    { month: 'Jan', traditional: 850000, aiSystem: 320000, savings: 530000 },
    { month: 'Feb', traditional: 920000, aiSystem: 340000, savings: 580000 },
    { month: 'Mar', traditional: 1100000, aiSystem: 380000, savings: 720000 },
    { month: 'Apr', traditional: 1250000, aiSystem: 420000, savings: 830000 },
    { month: 'May', traditional: 1400000, aiSystem: 450000, savings: 950000 },
    { month: 'Jun', traditional: 1350000, aiSystem: 480000, savings: 870000 }
  ];

  const satisfactionData = [
    { month: 'Jan', score: 72 },
    { month: 'Feb', score: 75 },
    { month: 'Mar', score: 82 },
    { month: 'Apr', score: 87 },
    { month: 'May', score: 91 },
    { month: 'Jun', score: 94 }
  ];

  const incidentPreventionData = [
    { name: 'Prevented', value: 847, color: '#10B981' },
    { name: 'Occurred', value: 153, color: '#EF4444' }
  ];

  const metrics = [
    {
      id: 'cost-savings',
      title: 'Cost Savings Analysis',
      description: 'Traditional vs AI-powered system costs',
      icon: 'TrendingDown',
      color: 'success'
    },
    {
      id: 'satisfaction',
      title: 'Tourist Satisfaction',
      description: 'Monthly satisfaction score improvements',
      icon: 'TrendingUp',
      color: 'primary'
    },
    {
      id: 'prevention',
      title: 'Incident Prevention',
      description: 'AI-powered incident prevention statistics',
      icon: 'Shield',
      color: 'secondary'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      success: 'bg-success text-success-foreground',
      primary: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground'
    };
    return colors?.[color] || colors?.primary;
  };

  const renderChart = () => {
    switch (selectedMetric) {
      case 'cost-savings':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="DollarSign" size={16} className="text-error" />
                  <span className="text-sm font-medium text-muted-foreground">Traditional Cost</span>
                </div>
                <p className="text-2xl font-bold text-foreground">₹1.35Cr</p>
                <p className="text-sm text-muted-foreground">Monthly average</p>
              </div>
              
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Zap" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">AI System Cost</span>
                </div>
                <p className="text-2xl font-bold text-foreground">₹48L</p>
                <p className="text-sm text-muted-foreground">Monthly average</p>
              </div>
              
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingDown" size={16} className="text-success" />
                  <span className="text-sm font-medium text-muted-foreground">Total Savings</span>
                </div>
                <p className="text-2xl font-bold text-success">₹87L</p>
                <p className="text-sm text-muted-foreground">Monthly average</p>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={costSavingsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" tickFormatter={(value) => `₹${(value / 100000)?.toFixed(1)}L`} />
                  <Tooltip 
                    formatter={(value) => [`₹${(value / 100000)?.toFixed(1)}L`, '']}
                    labelStyle={{ color: '#1F2937' }}
                    contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}
                  />
                  <Bar dataKey="traditional" fill="#EF4444" name="Traditional System" />
                  <Bar dataKey="aiSystem" fill="#1E40AF" name="AI System" />
                  <Bar dataKey="savings" fill="#10B981" name="Savings" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'satisfaction':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Star" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-muted-foreground">Current Score</span>
                </div>
                <p className="text-3xl font-bold text-foreground">94%</p>
                <p className="text-sm text-success">+22% from baseline</p>
              </div>
              
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingUp" size={16} className="text-success" />
                  <span className="text-sm font-medium text-muted-foreground">Improvement</span>
                </div>
                <p className="text-3xl font-bold text-success">+22%</p>
                <p className="text-sm text-muted-foreground">Since AI implementation</p>
              </div>
            </div>
            
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={satisfactionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#6B7280" />
                  <YAxis stroke="#6B7280" domain={[60, 100]} />
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Satisfaction Score']}
                    labelStyle={{ color: '#1F2937' }}
                    contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#1E40AF" 
                    strokeWidth={3}
                    dot={{ fill: '#1E40AF', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );

      case 'prevention':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Shield" size={16} className="text-success" />
                  <span className="text-sm font-medium text-muted-foreground">Prevention Rate</span>
                </div>
                <p className="text-3xl font-bold text-success">84.7%</p>
                <p className="text-sm text-muted-foreground">AI-powered prevention</p>
              </div>
              
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-muted-foreground">Total Incidents</span>
                </div>
                <p className="text-3xl font-bold text-foreground">1,000</p>
                <p className="text-sm text-muted-foreground">Tracked this month</p>
              </div>
            </div>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={incidentPreventionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {incidentPreventionData?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry?.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name) => [value, name]}
                    contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-success rounded-full"></div>
                <span className="text-sm text-foreground">Prevented (847)</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-error rounded-full"></div>
                <span className="text-sm text-foreground">Occurred (153)</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-government">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">ROI & Impact Metrics</h3>
            <p className="text-sm text-muted-foreground">Measurable benefits of AI-powered safety system</p>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="BarChart3" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Live Analytics</span>
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Metric Selection */}
        <div className="flex flex-wrap gap-2 mb-6">
          {metrics?.map((metric) => (
            <button
              key={metric?.id}
              onClick={() => setSelectedMetric(metric?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedMetric === metric?.id
                  ? `${getColorClasses(metric?.color)} shadow-government`
                  : 'bg-background text-muted-foreground hover:text-foreground hover:bg-muted border border-border'
              }`}
            >
              <Icon name={metric?.icon} size={16} />
              <span>{metric?.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Metric Description */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {metrics?.find(m => m?.id === selectedMetric)?.description}
          </p>
        </div>

        {/* Chart Display */}
        {renderChart()}
      </div>
    </div>
  );
};

export default ROIMetrics;