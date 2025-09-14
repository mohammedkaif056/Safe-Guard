import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const PhoneMockup = ({ currentScreen, onScreenChange, isEmergencyActive, demoVideoSrc = null, demoLoop = true }) => {
  const [batteryLevel] = useState(87);
  const [signalStrength] = useState(4);

  const getCurrentTime = () => {
    return new Date()?.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <div className="relative mx-auto">
      {/* Phone Frame */}
      <div className="relative w-80 h-[640px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
        {/* Screen */}
        <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
          {/* Status Bar */}
          <div className="flex items-center justify-between px-6 py-3 bg-gray-50 text-sm font-medium text-gray-800">
            <div className="flex items-center space-x-1">
              <span>{getCurrentTime()}</span>
            </div>
            <div className="flex items-center space-x-2">
              {/* Signal Strength */}
              <div className="flex items-center space-x-0.5">
                {[1, 2, 3, 4]?.map((bar) => (
                  <div
                    key={bar}
                    className={`w-1 rounded-full ${
                      bar <= signalStrength ? 'bg-gray-800' : 'bg-gray-300'
                    }`}
                    style={{ height: `${bar * 3 + 2}px` }}
                  />
                ))}
              </div>
              {/* Battery */}
              <div className="flex items-center space-x-1">
                <div className="relative w-6 h-3 border border-gray-800 rounded-sm">
                  <div 
                    className="h-full bg-gray-800 rounded-sm"
                    style={{ width: `${batteryLevel}%` }}
                  />
                  <div className="absolute -right-0.5 top-0.5 w-0.5 h-2 bg-gray-800 rounded-r-sm" />
                </div>
                <span className="text-xs">{batteryLevel}%</span>
              </div>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 h-full relative bg-white">
            {demoVideoSrc ? (
              <video
                className="absolute inset-0 w-full h-full object-cover"
                src={demoVideoSrc}
                autoPlay
                muted
                loop={demoLoop}
                playsInline
                preload="none"
                poster="/assets/images/no_image.png"
              />
            ) : (
              currentScreen
            )}
          </div>

          {/* Emergency Overlay */}
          {isEmergencyActive && (
            <div className="absolute inset-0 bg-red-600/95 flex items-center justify-center z-50">
              <div className="text-center text-white">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <Icon name="AlertTriangle" size={40} color="white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Emergency Activated</h3>
                <p className="text-sm opacity-90 mb-4">
                  Connecting to authorities...
                </p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-600 rounded-full" />
      </div>
      {/* Phone Shadow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 rounded-[3rem] pointer-events-none" />
    </div>
  );
};

export default PhoneMockup;