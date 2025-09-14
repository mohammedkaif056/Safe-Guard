import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { 
      path: '/', 
      label: 'Interactive Demo', 
      icon: 'Play',
      description: 'Experience live safety simulation'
    },
    { 
      path: '/ai-system-architecture', 
      label: 'AI Architecture', 
      icon: 'Brain',
      description: 'Explore intelligent safety systems'
    },
    { 
      path: '/government-dashboard-preview', 
      label: 'Gov Dashboard', 
      icon: 'BarChart3',
      description: 'Monitor tourist safety metrics'
    },
    { 
      path: '/tourist-mobile-experience', 
      label: 'Mobile Experience', 
      icon: 'Smartphone',
      description: 'Tourist-facing mobile interface'
    },
    { 
      path: '/privacy-compliance-center', 
      label: 'Privacy Center', 
      icon: 'Shield',
      description: 'Compliance and data protection'
    },
    { 
      path: '/community-safety-hub', 
      label: 'Safety Hub', 
      icon: 'Users',
      description: 'Community safety coordination'
    },
  ];

  const isActivePath = (path) => location?.pathname === path;
  const shouldShowLabels = !isCollapsed || isHovered;

  const Logo = () => (
    <div className="flex items-center space-x-3 p-4">
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-government">
          <Icon name="Shield" size={24} color="white" strokeWidth={2.5} />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
        </div>
      </div>
      {shouldShowLabels && (
        <div className="flex flex-col">
          <span className="text-lg font-bold text-foreground tracking-tight">
            SafeGuard
          </span>
          <span className="text-sm font-medium text-trust -mt-1">
            Tourist
          </span>
        </div>
      )}
    </div>
  );

  return (
    <aside 
      className={`fixed left-0 top-0 h-full bg-card border-r border-border shadow-elevated z-60 transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <Logo />

        {/* Toggle Button */}
        {onToggle && (
          <div className="px-4 pb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="w-full justify-center"
            >
              <Icon 
                name={isCollapsed ? "ChevronRight" : "ChevronLeft"} 
                size={16} 
              />
              {shouldShowLabels && (
                <span className="ml-2">
                  {isCollapsed ? 'Expand' : 'Collapse'}
                </span>
              )}
            </Button>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          {navigationItems?.map((item) => {
            const isActive = isActivePath(item?.path);
            
            return (
              <Link
                key={item?.path}
                to={item?.path}
                className={`group flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-government'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon 
                  name={item?.icon} 
                  size={20} 
                  className={`flex-shrink-0 ${isActive ? 'text-primary-foreground' : ''}`}
                />
                {shouldShowLabels && (
                  <div className="ml-3 flex-1 min-w-0">
                    <div className="font-medium truncate">
                      {item?.label}
                    </div>
                    {!isCollapsed && (
                      <div className={`text-xs mt-0.5 truncate ${
                        isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'
                      }`}>
                        {item?.description}
                      </div>
                    )}
                  </div>
                )}
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground rounded-r-full"></div>
                )}
                {/* Tooltip for collapsed state */}
                {isCollapsed && !isHovered && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-popover border border-border rounded-lg shadow-modal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 whitespace-nowrap">
                    <div className="font-medium text-popover-foreground">
                      {item?.label}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {item?.description}
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-border space-y-2">
          <Button
            variant="outline"
            size="sm"
            className={`${shouldShowLabels ? 'w-full justify-start' : 'w-full justify-center'}`}
          >
            <Icon name="Settings" size={16} />
            {shouldShowLabels && <span className="ml-2">Settings</span>}
          </Button>
          
          <Button
            variant="default"
            size="sm"
            className={`pulse-subtle ${shouldShowLabels ? 'w-full justify-start' : 'w-full justify-center'}`}
          >
            <Icon name="Zap" size={16} />
            {shouldShowLabels && <span className="ml-2">Emergency</span>}
          </Button>
        </div>

        {/* Status Indicator */}
        <div className="p-3 border-t border-border">
          <div className={`flex items-center ${shouldShowLabels ? 'space-x-3' : 'justify-center'}`}>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              {shouldShowLabels && (
                <span className="text-xs text-muted-foreground">
                  System Active
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;