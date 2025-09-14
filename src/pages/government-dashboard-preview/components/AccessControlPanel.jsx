import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AccessControlPanel = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('tourism');

  const departments = [
    {
      id: 'tourism',
      name: 'Tourism Board',
      icon: 'MapPin',
      color: 'primary',
      permissions: [
        'View aggregate safety scores',
        'Access tourist satisfaction data',
        'Generate tourism reports',
        'Monitor destination metrics',
        'Coordinate with local guides'
      ],
      activeUsers: 12,
      lastAccess: '2 minutes ago'
    },
    {
      id: 'emergency',
      name: 'Emergency Services',
      icon: 'Zap',
      color: 'error',
      permissions: [
        'Real-time incident alerts',
        'Emergency response coordination',
        'Medical emergency tracking',
        'Ambulance dispatch integration',
        'Hospital coordination'
      ],
      activeUsers: 8,
      lastAccess: '30 seconds ago'
    },
    {
      id: 'embassy',
      name: 'Embassy Officials',
      icon: 'Shield',
      color: 'secondary',
      permissions: [
        'Citizen-specific monitoring',
        'Consular assistance coordination',
        'Travel advisory updates',
        'Diplomatic incident handling',
        'Repatriation support'
      ],
      activeUsers: 5,
      lastAccess: '5 minutes ago'
    },
    {
      id: 'police',
      name: 'Local Police',
      icon: 'Users',
      color: 'warning',
      permissions: [
        'Crime incident reporting',
        'Security threat monitoring',
        'Tourist complaint handling',
        'Law enforcement coordination',
        'Public safety oversight'
      ],
      activeUsers: 15,
      lastAccess: '1 minute ago'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: 'bg-primary text-primary-foreground',
      secondary: 'bg-secondary text-secondary-foreground',
      error: 'bg-error text-error-foreground',
      warning: 'bg-warning text-warning-foreground'
    };
    return colors?.[color] || colors?.primary;
  };

  const selectedDept = departments?.find(dept => dept?.id === selectedDepartment);

  return (
    <div className="bg-card border border-border rounded-lg shadow-government">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Multi-Tier Access Control</h3>
            <p className="text-sm text-muted-foreground">Department-specific dashboard permissions</p>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={16} className="text-success" />
            <span className="text-sm font-medium text-success">Secure Access</span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Department Selection */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground mb-4">Government Departments</h4>
            {departments?.map((dept) => (
              <div
                key={dept?.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedDepartment === dept?.id
                    ? 'border-primary bg-primary/5' :'border-border bg-background hover:bg-muted/50'
                }`}
                onClick={() => setSelectedDepartment(dept?.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getColorClasses(dept?.color)}`}>
                    <Icon name={dept?.icon} size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-foreground">{dept?.name}</h5>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{dept?.activeUsers} active users</span>
                      <span>•</span>
                      <span>{dept?.lastAccess}</span>
                    </div>
                  </div>
                  {selectedDepartment === dept?.id && (
                    <Icon name="Check" size={16} className="text-primary" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Permission Details */}
          <div className="lg:col-span-2">
            {selectedDept && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(selectedDept?.color)}`}>
                    <Icon name={selectedDept?.icon} size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-foreground">{selectedDept?.name}</h4>
                    <p className="text-sm text-muted-foreground">Access level and permissions overview</p>
                  </div>
                </div>

                {/* Permissions List */}
                <div>
                  <h5 className="font-semibold text-foreground mb-3">Dashboard Permissions</h5>
                  <div className="space-y-2">
                    {selectedDept?.permissions?.map((permission, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-background border border-border rounded-lg">
                        <Icon name="Check" size={16} className="text-success" />
                        <span className="text-sm text-foreground">{permission}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Access Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-background border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Users" size={16} className="text-primary" />
                      <span className="text-sm font-medium text-muted-foreground">Active Users</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{selectedDept?.activeUsers}</p>
                  </div>
                  
                  <div className="bg-background border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Clock" size={16} className="text-success" />
                      <span className="text-sm font-medium text-muted-foreground">Last Access</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">{selectedDept?.lastAccess}</p>
                  </div>
                  
                  <div className="bg-background border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Shield" size={16} className="text-warning" />
                      <span className="text-sm font-medium text-muted-foreground">Security Level</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">High</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-3 pt-4 border-t border-border">
                  <Button variant="outline" size="sm">
                    <Icon name="Settings" size={16} />
                    Configure Access
                  </Button>
                  <Button variant="outline" size="sm">
                    <Icon name="Users" size={16} />
                    Manage Users
                  </Button>
                  <Button variant="outline" size="sm">
                    <Icon name="FileText" size={16} />
                    Access Logs
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessControlPanel;