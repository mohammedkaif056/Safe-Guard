import React from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const AppScreen = ({ screenType, onNavigate, onEmergency }) => {
  const renderHomeScreen = () => (
    <div className="h-full flex flex-col bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <div className="px-6 py-4 bg-white shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Icon name="Shield" size={16} color="white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">SafeGuard</h1>
              <p className="text-xs text-gray-500">Tourist</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs text-gray-600">Protected</span>
          </div>
        </div>
      </div>

      {/* Safety Status Card */}
      <div className="px-6 py-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-900">Safety Status</h2>
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={14} color="#059669" />
              <span className="text-xs text-green-600">Goa, India</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-sm font-medium text-gray-900">Safe Zone</span>
              </div>
              <p className="text-xs text-gray-600">Popular tourist area with high security</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-green-600">9.2</div>
              <div className="text-xs text-gray-500">Safety Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-2">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => onNavigate('check-in')}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-left hover:bg-gray-50 transition-colors"
          >
            <Icon name="MapPin" size={20} color="#1E40AF" className="mb-2" />
            <div className="text-sm font-medium text-gray-900">Check In</div>
            <div className="text-xs text-gray-500">Share location</div>
          </button>
          <button 
            onClick={() => onNavigate('safety-tips')}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 text-left hover:bg-gray-50 transition-colors"
          >
            <Icon name="Lightbulb" size={20} color="#059669" className="mb-2" />
            <div className="text-sm font-medium text-gray-900">Safety Tips</div>
            <div className="text-xs text-gray-500">Local insights</div>
          </button>
        </div>
      </div>

      {/* Emergency Button */}
      <div className="flex-1 flex items-end px-6 pb-8">
        <button
          onClick={onEmergency}
          className="w-full bg-red-600 hover:bg-red-700 text-white rounded-2xl py-6 shadow-lg transition-all duration-200 transform active:scale-95"
        >
          <div className="flex items-center justify-center space-x-3">
            <Icon name="AlertTriangle" size={24} color="white" />
            <span className="text-lg font-bold">Emergency</span>
          </div>
          <p className="text-sm opacity-90 mt-1">Tap for immediate help</p>
        </button>
      </div>
    </div>
  );

  const renderCheckInScreen = () => (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 bg-white shadow-sm flex items-center">
        <button onClick={() => onNavigate('home')} className="mr-4">
          <Icon name="ArrowLeft" size={20} color="#374151" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Check In</h1>
      </div>

      {/* Location Card */}
      <div className="px-6 py-4">
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Icon name="MapPin" size={20} color="white" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Current Location</h2>
              <p className="text-xs text-gray-600">Detected automatically</p>
            </div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <p className="text-sm font-medium text-gray-900">Baga Beach, North Goa</p>
            <p className="text-xs text-gray-600 mt-1">Popular beach destination • High safety rating</p>
          </div>
        </div>
      </div>

      {/* Check-in Options */}
      <div className="px-6 py-2 flex-1">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Share with</h3>
        <div className="space-y-3">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon name="Users" size={20} color="#059669" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Family & Friends</p>
                  <p className="text-xs text-gray-600">3 contacts will be notified</p>
                </div>
              </div>
              <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} color="white" />
              </div>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon name="Building" size={20} color="#1E40AF" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Embassy Services</p>
                  <p className="text-xs text-gray-600">Optional safety registration</p>
                </div>
              </div>
              <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Check In Button */}
      <div className="px-6 pb-8">
        <Button 
          variant="default" 
          fullWidth 
          className="py-4 text-lg font-semibold"
          onClick={() => onNavigate('home')}
        >
          Check In Now
        </Button>
      </div>
    </div>
  );

  const renderSafetyTipsScreen = () => (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 bg-white shadow-sm flex items-center">
        <button onClick={() => onNavigate('home')} className="mr-4">
          <Icon name="ArrowLeft" size={20} color="#374151" />
        </button>
        <h1 className="text-lg font-semibold text-gray-900">Safety Tips</h1>
      </div>

      {/* Location Context */}
      <div className="px-6 py-4 bg-green-50">
        <div className="flex items-center space-x-3">
          <Icon name="MapPin" size={16} color="#059669" />
          <span className="text-sm font-medium text-green-800">Goa Beach Safety</span>
        </div>
      </div>

      {/* Tips List */}
      <div className="flex-1 px-6 py-4 space-y-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Waves" size={16} color="#1E40AF" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Beach Safety</h3>
              <p className="text-xs text-gray-600">
                Swim only in designated areas with lifeguards. Red flags indicate dangerous conditions.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Sun" size={16} color="#EA580C" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Sun Protection</h3>
              <p className="text-xs text-gray-600">
                UV levels are high. Use SPF 30+ sunscreen and seek shade between 11 AM - 3 PM.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="Users" size={16} color="#059669" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">Local Customs</h3>
              <p className="text-xs text-gray-600">
                Respect local dress codes. Cover up when visiting religious sites or local markets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const screens = {
    home: renderHomeScreen,
    'check-in': renderCheckInScreen,
    'safety-tips': renderSafetyTipsScreen
  };

  return screens?.[screenType] || renderHomeScreen();
};

export default AppScreen;