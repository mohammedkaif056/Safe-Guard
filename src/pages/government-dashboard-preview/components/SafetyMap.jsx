import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import Icon from '../../../components/AppIcon';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const SafetyMap = () => {
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [currentZone, setCurrentZone] = useState(null);
  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);
  const [zones, setZones] = useState([
    {
      id: "zone-1",
      name: "Connaught Place",
      coords: [[28.6315, 77.2167], [28.6325, 77.2167], [28.6325, 77.2177], [28.6315, 77.2177]],
      feedback: {
        safe: 3,
        caution: 2,
        unsafe: 5
      }
    },
    {
      id: "zone-2", 
      name: "Red Fort Area",
      coords: [[28.6559, 77.2409], [28.6569, 77.2409], [28.6569, 77.2419], [28.6559, 77.2419]],
      feedback: {
        safe: 8,
        caution: 1,
        unsafe: 1
      }
    },
    {
      id: "zone-3",
      name: "India Gate",
      coords: [[28.6129, 77.2295], [28.6139, 77.2295], [28.6139, 77.2305], [28.6129, 77.2305]],
      feedback: {
        safe: 12,
        caution: 3,
        unsafe: 2
      }
    },
    {
      id: "zone-4",
      name: "Chandni Chowk",
      coords: [[28.6561, 77.2307], [28.6571, 77.2307], [28.6571, 77.2317], [28.6561, 77.2317]],
      feedback: {
        safe: 2,
        caution: 4,
        unsafe: 8
      }
    }
  ]);

  const regions = [
    {
      id: 1,
      name: "Delhi NCR",
      coordinates: { lat: 28.6139, lng: 77.2090 },
      touristCount: 1247,
      safetyScore: 92,
      incidents: 2,
      status: "safe"
    },
    {
      id: 2,
      name: "Mumbai",
      coordinates: { lat: 19.0760, lng: 72.8777 },
      touristCount: 856,
      safetyScore: 88,
      incidents: 1,
      status: "safe"
    },
    {
      id: 3,
      name: "Goa",
      coordinates: { lat: 15.2993, lng: 74.1240 },
      touristCount: 2134,
      safetyScore: 95,
      incidents: 0,
      status: "excellent"
    },
    {
      id: 4,
      name: "Rajasthan",
      coordinates: { lat: 27.0238, lng: 74.2179 },
      touristCount: 1689,
      safetyScore: 85,
      incidents: 3,
      status: "caution"
    }
  ];

  // Load feedback from localStorage on component mount
  useEffect(() => {
    const savedFeedback = localStorage.getItem('safetyZoneFeedback');
    if (savedFeedback) {
      try {
        const parsedFeedback = JSON.parse(savedFeedback);
        setZones(prevZones => 
          prevZones.map(zone => ({
            ...zone,
            feedback: parsedFeedback[zone.id] || zone.feedback
          }))
        );
      } catch (error) {
        console.error('Error loading feedback from localStorage:', error);
      }
    }
  }, []);

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error('Error getting location:', error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    }
  }, []);

  const getZoneColor = ({ safe, caution, unsafe }) => {
    const total = safe + caution + unsafe;
    if (total === 0) return '#6b7280'; // gray for no feedback
    
    const unsafeRatio = unsafe / total;
    if (unsafeRatio > 0.5) return '#ef4444'; // red
    else if (unsafeRatio > 0.2) return '#f59e0b'; // yellow
    else return '#10b981'; // green
  };

  const getStatusColor = (status) => {
    const colors = {
      excellent: "bg-success",
      safe: "bg-primary", 
      caution: "bg-warning",
      alert: "bg-error"
    };
    return colors?.[status] || colors?.safe;
  };

  const checkUserInZone = (userLat, userLng, zoneCoords) => {
    // Simple point-in-polygon check
    let inside = false;
    for (let i = 0, j = zoneCoords.length - 1; i < zoneCoords.length; j = i++) {
      if (((zoneCoords[i][1] > userLng) !== (zoneCoords[j][1] > userLng)) &&
          (userLat < (zoneCoords[j][0] - zoneCoords[i][0]) * (userLng - zoneCoords[i][1]) / (zoneCoords[j][1] - zoneCoords[i][1]) + zoneCoords[i][0])) {
        inside = !inside;
      }
    }
    return inside;
  };

  const handleZoneClick = (zone) => {
    setCurrentZone(zone);
    setShowFeedbackPopup(true);
  };

  const submitFeedback = (zoneId, feedbackType) => {
    const hasVoted = localStorage.getItem(`voted_${zoneId}`);
    if (hasVoted) {
      alert('You have already provided feedback for this zone.');
      return;
    }

    setZones(prevZones => 
      prevZones.map(zone => 
        zone.id === zoneId 
          ? { ...zone, feedback: { ...zone.feedback, [feedbackType]: zone.feedback[feedbackType] + 1 } }
          : zone
      )
    );

    // Save to localStorage
    const feedbackData = {};
    zones.forEach(zone => {
      feedbackData[zone.id] = zone.feedback;
    });
    localStorage.setItem('safetyZoneFeedback', JSON.stringify(feedbackData));
    localStorage.setItem(`voted_${zoneId}`, 'true');

    setShowFeedbackPopup(false);
    setCurrentZone(null);
  };

  // Component to handle map events
  const MapEvents = () => {
    useMapEvents({
      click: (e) => {
        const { lat, lng } = e.latlng;
        
        // Check if click is in any zone
        const clickedZone = zones.find(zone => 
          checkUserInZone(lat, lng, zone.coords)
        );
        
        if (clickedZone) {
          handleZoneClick(clickedZone);
        }
      }
    });
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-government">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI Geo-Fencing Safety Map</h3>
            <p className="text-sm text-muted-foreground">Interactive zones with real-time feedback</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">Live Updates</span>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Leaflet Map */}
          <div className="lg:col-span-2">
            <div className="relative bg-muted rounded-lg overflow-hidden" style={{ height: '400px' }}>
              <MapContainer
                center={[28.6139, 77.2090]}
                zoom={13}
                style={{ height: '100%', width: '100%' }}
                className="rounded-lg"
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                />
                
                {/* Render zones as polygons */}
                {zones.map((zone) => (
                  <Polygon
                    key={zone.id}
                    positions={zone.coords}
                    pathOptions={{
                      color: getZoneColor(zone.feedback),
                      fillColor: getZoneColor(zone.feedback),
                      fillOpacity: 0.3,
                      weight: 2
                    }}
                    eventHandlers={{
                      click: () => handleZoneClick(zone)
                    }}
                  >
                    <Popup>
                      <div className="p-2">
                        <h4 className="font-semibold text-sm">{zone.name}</h4>
                        <div className="mt-2 space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-green-600">Safe:</span>
                            <span>{zone.feedback.safe}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-yellow-600">Caution:</span>
                            <span>{zone.feedback.caution}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-red-600">Unsafe:</span>
                            <span>{zone.feedback.unsafe}</span>
                          </div>
                        </div>
                        <button 
                          className="mt-2 px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                          onClick={() => handleZoneClick(zone)}
                        >
                          Provide Feedback
                        </button>
                      </div>
                    </Popup>
                  </Polygon>
                ))}

                {/* User location marker */}
                {userLocation && (
                  <Marker position={userLocation}>
                    <Popup>
                      <div className="text-center">
                        <Icon name="MapPin" size={16} className="mx-auto mb-1" />
                        <span className="text-sm font-medium">Your Location</span>
                      </div>
                    </Popup>
                  </Marker>
                )}

                <MapEvents />
              </MapContainer>
              
              {/* Zone Legend */}
              <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm border border-border rounded-lg p-3">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold">Zone Safety Status</h4>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-xs font-medium">Safe Zone</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-xs font-medium">Caution Zone</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <span className="text-xs font-medium">Unsafe Zone</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instructions */}
              <div className="absolute bottom-4 right-4 bg-background/95 backdrop-blur-sm border border-border rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="Info" size={16} className="text-primary" />
                  <span className="text-sm font-medium">Click zones to provide feedback</span>
                </div>
              </div>
            </div>
          </div>

          {/* Zone Details */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Zone Overview</h4>
            <div className="space-y-3">
              {zones.map((zone) => (
                <div
                  key={zone.id}
                  className={`p-4 border border-border rounded-lg cursor-pointer transition-all duration-200 hover:shadow-government ${
                    selectedRegion === zone.id ? 'bg-primary/5 border-primary' : 'bg-background'
                  }`}
                  onClick={() => setSelectedRegion(selectedRegion === zone.id ? null : zone.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-foreground">{zone.name}</h5>
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: getZoneColor(zone.feedback) }}
                    ></div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-green-600">Safe Reports</span>
                      <span className="font-medium text-foreground">{zone.feedback.safe}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-yellow-600">Caution Reports</span>
                      <span className="font-medium text-foreground">{zone.feedback.caution}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-red-600">Unsafe Reports</span>
                      <span className="font-medium text-foreground">{zone.feedback.unsafe}</span>
                    </div>
                  </div>

                  {selectedRegion === zone.id && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <button 
                        className="w-full px-3 py-2 bg-primary text-primary-foreground text-sm rounded hover:bg-primary/90"
                        onClick={() => handleZoneClick(zone)}
                      >
                        Provide Feedback
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Popup */}
      {showFeedbackPopup && currentZone && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-background border border-border rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Safety Feedback</h3>
              <button 
                onClick={() => setShowFeedbackPopup(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-2">
                How safe do you feel in <strong>{currentZone.name}</strong>?
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => submitFeedback(currentZone.id, 'safe')}
                className="w-full flex items-center space-x-3 p-3 border border-green-200 rounded-lg hover:bg-green-50 transition-colors"
              >
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span className="font-medium text-green-700">Safe</span>
              </button>
              
              <button
                onClick={() => submitFeedback(currentZone.id, 'caution')}
                className="w-full flex items-center space-x-3 p-3 border border-yellow-200 rounded-lg hover:bg-yellow-50 transition-colors"
              >
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="font-medium text-yellow-700">Caution</span>
              </button>
              
              <button
                onClick={() => submitFeedback(currentZone.id, 'unsafe')}
                className="w-full flex items-center space-x-3 p-3 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
              >
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="font-medium text-red-700">Unsafe</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SafetyMap;