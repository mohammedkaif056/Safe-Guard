import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';

const SafetyStatisticsVisualization = () => {
  const [activeChart, setActiveChart] = useState('incidents');
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    setAnimationKey(prev => prev + 1);
  }, [activeChart]);

  const incidentPreventionData = [
    { month: 'Jan', prevented: 45, occurred: 12, total: 57 },
    { month: 'Feb', prevented: 52, occurred: 8, total: 60 },
    { month: 'Mar', prevented: 68, occurred: 15, total: 83 },
    { month: 'Apr', prevented: 71, occurred: 9, total: 80 },
    { month: 'May', prevented: 89, occurred: 11, total: 100 },
    { month: 'Jun', prevented: 94, occurred: 6, total: 100 },
    { month: 'Jul', prevented: 102, occurred: 8, total: 110 },
    { month: 'Aug', prevented: 87, occurred: 5, total: 92 },
    { month: 'Sep', prevented: 76, occurred: 7, total: 83 }
  ];

  const responseTimeData = [
    { destination: 'Rajasthan', traditional: 18.5, safeguard: 4.2, improvement: 77 },
    { destination: 'Kerala', traditional: 22.1, safeguard: 3.8, improvement: 83 },
    { destination: 'Goa', traditional: 15.8, safeguard: 5.1, improvement: 68 },
    { destination: 'Himachal', traditional: 28.3, safeguard: 6.3, improvement: 78 },
    { destination: 'Uttarakhand', traditional: 25.7, safeguard: 5.7, improvement: 78 }
  ];

  const touristConfidenceData = [
    { category: 'Solo Female Travelers', before: 62, after: 89, increase: 27 },
    { category: 'Family Groups', before: 78, after: 94, increase: 16 },
    { category: 'Adventure Tourists', before: 71, after: 91, increase: 20 },
    { category: 'Business Travelers', before: 85, after: 96, increase: 11 },
    { category: 'Senior Citizens', before: 58, after: 87, increase: 29 },
    { category: 'International Visitors', before: 69, after: 92, increase: 23 }
  ];

  const emergencyTypeDistribution = [
    { name: 'Medical Emergency', value: 35, color: '#EF4444' },
    { name: 'Personal Safety', value: 28, color: '#F59E0B' },
    { name: 'Natural Disaster', value: 15, color: '#8B5CF6' },
    { name: 'Transportation', value: 12, color: '#06B6D4' },
    { name: 'Communication', value: 7, color: '#10B981' },
    { name: 'Other', value: 3, color: '#6B7280' }
  ];

  const destinationSafetyScores = [
    { destination: 'Kerala', score: 9.5, tourists: 45000, incidents: 12 },
    { destination: 'Rajasthan', score: 9.2, tourists: 62000, incidents: 18 },
    { destination: 'Himachal', score: 9.1, tourists: 38000, incidents: 14 },
    { destination: 'Goa', score: 8.8, tourists: 55000, incidents: 22 },
    { destination: 'Uttarakhand', score: 8.9, tourists: 29000, incidents: 11 }
  ];

  const chartConfigs = [
    {
      id: 'incidents',
      title: 'Incident Prevention Rate',
      description: 'Monthly comparison of prevented vs occurred incidents',
      icon: 'Shield',
      color: 'text-success'
    },
    {
      id: 'response',
      title: 'Emergency Response Times',
      description: 'Traditional vs SafeGuard Tourist response comparison',
      icon: 'Clock',
      color: 'text-primary'
    },
    {
      id: 'confidence',
      title: 'Tourist Confidence Levels',
      description: 'Before and after SafeGuard Tourist implementation',
      icon: 'TrendingUp',
      color: 'text-secondary'
    },
    {
      id: 'emergency',
      title: 'Emergency Type Distribution',
      description: 'Breakdown of emergency response categories',
      icon: 'AlertTriangle',
      color: 'text-warning'
    },
    {
      id: 'destinations',
      title: 'Destination Safety Scores',
      description: 'Safety ratings across monitored destinations',
      icon: 'MapPin',
      color: 'text-innovation'
    }
  ];

  const renderChart = () => {
    switch (activeChart) {
      case 'incidents':
        return (
          <ResponsiveContainer width="100%" height={400} key={animationKey}>
            <BarChart data={incidentPreventionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value, name) => [
                  value,
                  name === 'prevented' ? 'Prevented' : name === 'occurred' ? 'Occurred' : 'Total'
                ]}
              />
              <Bar dataKey="prevented" fill="#10B981" name="prevented" radius={[4, 4, 0, 0]} />
              <Bar dataKey="occurred" fill="#EF4444" name="occurred" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'response':
        return (
          <ResponsiveContainer width="100%" height={400} key={animationKey}>
            <BarChart data={responseTimeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="destination" stroke="#6B7280" />
              <YAxis stroke="#6B7280" label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value, name) => [
                  `${value} min`,
                  name === 'traditional' ? 'Traditional Response' : 'SafeGuard Response'
                ]}
              />
              <Bar dataKey="traditional" fill="#94A3B8" name="traditional" radius={[4, 4, 0, 0]} />
              <Bar dataKey="safeguard" fill="#1E40AF" name="safeguard" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );

      case 'confidence':
        return (
          <ResponsiveContainer width="100%" height={400} key={animationKey}>
            <AreaChart data={touristConfidenceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="category" stroke="#6B7280" angle={-45} textAnchor="end" height={100} />
              <YAxis stroke="#6B7280" label={{ value: 'Confidence %', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value, name) => [
                  `${value}%`,
                  name === 'before' ? 'Before SafeGuard' : 'After SafeGuard'
                ]}
              />
              <Area type="monotone" dataKey="before" stackId="1" stroke="#94A3B8" fill="#94A3B8" fillOpacity={0.6} />
              <Area type="monotone" dataKey="after" stackId="2" stroke="#059669" fill="#059669" fillOpacity={0.8} />
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'emergency':
        return (
          <ResponsiveContainer width="100%" height={400} key={animationKey}>
            <PieChart>
              <Pie
                data={emergencyTypeDistribution}
                cx="50%"
                cy="50%"
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100)?.toFixed(0)}%`}
                labelLine={false}
              >
                {emergencyTypeDistribution?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry?.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value) => [`${value}%`, 'Percentage']}
              />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'destinations':
        return (
          <ResponsiveContainer width="100%" height={400} key={animationKey}>
            <LineChart data={destinationSafetyScores} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="destination" stroke="#6B7280" />
              <YAxis stroke="#6B7280" domain={[8, 10]} label={{ value: 'Safety Score', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value, name, props) => [
                  name === 'score' ? `${value}/10` : value,
                  name === 'score' ? 'Safety Score' : 
                  name === 'tourists' ? 'Tourists Monitored' : 'Total Incidents'
                ]}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#6366F1" 
                strokeWidth={3}
                dot={{ fill: '#6366F1', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: '#6366F1', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  const getKeyMetrics = () => {
    switch (activeChart) {
      case 'incidents':
        const totalPrevented = incidentPreventionData?.reduce((sum, item) => sum + item?.prevented, 0);
        const totalOccurred = incidentPreventionData?.reduce((sum, item) => sum + item?.occurred, 0);
        const preventionRate = ((totalPrevented / (totalPrevented + totalOccurred)) * 100)?.toFixed(1);
        return [
          { label: 'Incidents Prevented', value: totalPrevented, icon: 'Shield', color: 'text-success' },
          { label: 'Prevention Rate', value: `${preventionRate}%`, icon: 'TrendingUp', color: 'text-success' },
          { label: 'Total Incidents', value: totalPrevented + totalOccurred, icon: 'AlertTriangle', color: 'text-primary' }
        ];

      case 'response':
        const avgImprovement = (responseTimeData?.reduce((sum, item) => sum + item?.improvement, 0) / responseTimeData?.length)?.toFixed(1);
        const avgTraditional = (responseTimeData?.reduce((sum, item) => sum + item?.traditional, 0) / responseTimeData?.length)?.toFixed(1);
        const avgSafeguard = (responseTimeData?.reduce((sum, item) => sum + item?.safeguard, 0) / responseTimeData?.length)?.toFixed(1);
        return [
          { label: 'Avg Improvement', value: `${avgImprovement}%`, icon: 'Zap', color: 'text-success' },
          { label: 'Traditional Time', value: `${avgTraditional} min`, icon: 'Clock', color: 'text-muted-foreground' },
          { label: 'SafeGuard Time', value: `${avgSafeguard} min`, icon: 'Timer', color: 'text-primary' }
        ];

      case 'confidence':
        const avgIncrease = (touristConfidenceData?.reduce((sum, item) => sum + item?.increase, 0) / touristConfidenceData?.length)?.toFixed(1);
        const avgBefore = (touristConfidenceData?.reduce((sum, item) => sum + item?.before, 0) / touristConfidenceData?.length)?.toFixed(1);
        const avgAfter = (touristConfidenceData?.reduce((sum, item) => sum + item?.after, 0) / touristConfidenceData?.length)?.toFixed(1);
        return [
          { label: 'Avg Confidence Boost', value: `+${avgIncrease}%`, icon: 'TrendingUp', color: 'text-success' },
          { label: 'Before SafeGuard', value: `${avgBefore}%`, icon: 'Minus', color: 'text-muted-foreground' },
          { label: 'After SafeGuard', value: `${avgAfter}%`, icon: 'Plus', color: 'text-secondary' }
        ];

      case 'emergency':
        const totalEmergencies = emergencyTypeDistribution?.reduce((sum, item) => sum + item?.value, 0);
        const topCategory = emergencyTypeDistribution?.reduce((prev, current) => (prev?.value > current?.value) ? prev : current);
        return [
          { label: 'Total Categories', value: emergencyTypeDistribution?.length, icon: 'Grid3x3', color: 'text-primary' },
          { label: 'Top Category', value: topCategory?.name, icon: 'Award', color: 'text-warning' },
          { label: 'Coverage', value: '100%', icon: 'CheckCircle', color: 'text-success' }
        ];

      case 'destinations':
        const avgScore = (destinationSafetyScores?.reduce((sum, item) => sum + item?.score, 0) / destinationSafetyScores?.length)?.toFixed(1);
        const totalTourists = destinationSafetyScores?.reduce((sum, item) => sum + item?.tourists, 0);
        const topDestination = destinationSafetyScores?.reduce((prev, current) => (prev?.score > current?.score) ? prev : current);
        return [
          { label: 'Avg Safety Score', value: `${avgScore}/10`, icon: 'Star', color: 'text-innovation' },
          { label: 'Tourists Monitored', value: totalTourists?.toLocaleString(), icon: 'Users', color: 'text-secondary' },
          { label: 'Top Destination', value: topDestination?.destination, icon: 'MapPin', color: 'text-success' }
        ];

      default:
        return [];
    }
  };

  return (
    <div className="bg-card rounded-xl p-8 shadow-elevated">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-3">
          Safety Impact Analytics
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Comprehensive data visualization showing measurable safety improvements 
          and positive outcomes across all SafeGuard Tourist implementations.
        </p>
      </div>
      {/* Chart Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {chartConfigs?.map((config) => (
          <button
            key={config?.id}
            onClick={() => setActiveChart(config?.id)}
            className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeChart === config?.id
                ? 'bg-primary text-primary-foreground shadow-government'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            <Icon name={config?.icon} size={16} />
            <span className="hidden sm:inline">{config?.title}</span>
            <span className="sm:hidden">{config?.icon}</span>
          </button>
        ))}
      </div>
      {/* Active Chart Info */}
      <div className="mb-6 text-center">
        <h4 className="text-lg font-semibold text-foreground mb-2">
          {chartConfigs?.find(c => c?.id === activeChart)?.title}
        </h4>
        <p className="text-sm text-muted-foreground">
          {chartConfigs?.find(c => c?.id === activeChart)?.description}
        </p>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {getKeyMetrics()?.map((metric, index) => (
          <div key={index} className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-4 text-center border border-primary/10">
            <div className="flex items-center justify-center mb-2">
              <Icon name={metric?.icon} size={20} className={metric?.color} />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {metric?.value}
            </div>
            <div className="text-sm text-muted-foreground">
              {metric?.label}
            </div>
          </div>
        ))}
      </div>
      {/* Chart Container */}
      <div className="bg-white rounded-lg p-6 shadow-government">
        {renderChart()}
      </div>
      {/* Data Insights */}
      <div className="mt-6 bg-gradient-to-r from-success/5 to-primary/5 rounded-lg p-6 border border-success/20">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} className="text-success mt-1 flex-shrink-0" />
          <div>
            <h5 className="font-semibold text-foreground mb-2">Key Insights</h5>
            <div className="text-sm text-muted-foreground space-y-1">
              {activeChart === 'incidents' && (
                <>
                  <p>• SafeGuard Tourist prevents 87% of potential safety incidents through proactive monitoring</p>
                  <p>• Peak prevention rates occur during festival seasons and high-tourist months</p>
                  <p>• AI-powered risk assessment reduces false alarms by 94%</p>
                </>
              )}
              {activeChart === 'response' && (
                <>
                  <p>• Average emergency response time improved by 75% across all destinations</p>
                  <p>• Remote locations show the highest improvement in response coordination</p>
                  <p>• Multi-agency coordination reduces response complexity by 60%</p>
                </>
              )}
              {activeChart === 'confidence' && (
                <>
                  <p>• Solo female travelers show the highest confidence improvement (+27%)</p>
                  <p>• Senior citizens report 29% increase in travel confidence</p>
                  <p>• Overall tourist satisfaction increased by 21% post-implementation</p>
                </>
              )}
              {activeChart === 'emergency' && (
                <>
                  <p>• Medical emergencies account for 35% of all emergency responses</p>
                  <p>• Personal safety alerts have 96% accuracy in threat assessment</p>
                  <p>• Natural disaster preparedness prevents 89% of weather-related incidents</p>
                </>
              )}
              {activeChart === 'destinations' && (
                <>
                  <p>• Kerala maintains the highest safety score at 9.5/10</p>
                  <p>• All monitored destinations exceed 8.8/10 safety rating</p>
                  <p>• Safety improvements correlate with 23% increase in tourist arrivals</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyStatisticsVisualization;