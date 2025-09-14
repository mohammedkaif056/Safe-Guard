import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import AnimatedSection from '../../../components/ui/AnimatedSection';

const InteractiveFeatures = () => {
  const [activeDemo, setActiveDemo] = useState('panic-button');
  const [panicButtonPressed, setPanicButtonPressed] = useState(false);
  const [geoFenceStatus, setGeoFenceStatus] = useState('safe');
  const [emergencyTimer, setEmergencyTimer] = useState(0);

  const demoFeatures = [
    {
      id: 'panic-button',
      name: 'Emergency Panic Button',
      icon: 'AlertTriangle',
      description: 'Instant emergency alert with GPS location and automated response',
      color: 'text-error'
    },
    {
      id: 'geo-fence',
      name: 'Smart Geo-fencing',
      icon: 'MapPin',
      description: 'Automated alerts when entering or leaving designated safe zones',
      color: 'text-primary'
    },
    {
      id: 'ai-chat',
      name: 'Multilingual AI Assistant',
      icon: 'MessageCircle',
      description: '24/7 AI support in 15+ languages for tourist assistance',
      color: 'text-secondary'
    },
    {
      id: 'blockchain-id',
      name: 'Blockchain Identity',
      icon: 'Shield',
      description: 'Secure identity verification with privacy-preserving technology',
      color: 'text-accent'
    }
  ];

  const mockChatMessages = [
    { sender: 'Tourist', message: 'Help! I think I\'m lost near the market area.', time: '14:23' },
    { sender: 'AI Assistant', message: 'I can help you! I see you\'re near Central Market. Are you safe right now?', time: '14:23' },
    { sender: 'Tourist', message: 'Yes, I\'m safe but don\'t know how to get back to my hotel.', time: '14:24' },
    { sender: 'AI Assistant', message: 'Perfect! I\'ve sent your location to local authorities and your hotel. A guide will reach you in 5 minutes. Stay where you are.', time: '14:24' }
  ];

  useEffect(() => {
    let interval;
    if (panicButtonPressed) {
      interval = setInterval(() => {
        setEmergencyTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [panicButtonPressed]);

  const handlePanicButton = () => {
    setPanicButtonPressed(true);
    setEmergencyTimer(0);
    
    // Reset after 10 seconds
    setTimeout(() => {
      setPanicButtonPressed(false);
      setEmergencyTimer(0);
    }, 10000);
  };

  const toggleGeoFence = () => {
    setGeoFenceStatus(prev => prev === 'safe' ? 'warning' : 'safe');
  };

  const renderDemo = () => {
    switch (activeDemo) {
      case 'panic-button':
        return (
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">Emergency Panic Button Demo</h3>
              <p className="text-muted-foreground">Press the button to simulate an emergency alert</p>
            </div>
            
            <div className="flex flex-col items-center space-y-4">
              <motion.button
                onClick={handlePanicButton}
                disabled={panicButtonPressed}
                className={`w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                  panicButtonPressed 
                    ? 'bg-error border-error text-error-foreground' 
                    : 'bg-error/10 border-error text-error hover:bg-error hover:text-error-foreground'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  scale: panicButtonPressed ? [1, 1.1, 1] : 1,
                  boxShadow: panicButtonPressed ? [
                    "0 0 0 0 rgba(239, 68, 68, 0.4)",
                    "0 0 0 20px rgba(239, 68, 68, 0)",
                    "0 0 0 0 rgba(239, 68, 68, 0)"
                  ] : "0 0 0 0 rgba(239, 68, 68, 0)"
                }}
                transition={{ duration: 0.6, repeat: panicButtonPressed ? Infinity : 0 }}
              >
                <Icon name="AlertTriangle" size={48} />
              </motion.button>
              
              <AnimatePresence>
                {panicButtonPressed && (
                  <motion.div 
                    className="text-center space-y-2"
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="text-lg font-bold text-error"
                      animate={{ color: ["#ef4444", "#dc2626", "#ef4444"] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      EMERGENCY ALERT SENT
                    </motion.div>
                    <div className="text-sm text-muted-foreground">
                      Response time: {emergencyTimer}s
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      {[
                        "GPS location transmitted",
                        "Local authorities notified", 
                        "Embassy contacted",
                        "Emergency contacts alerted"
                      ].map((item, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.2 }}
                        >
                          ✓ {item}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );

      case 'geo-fence':
        return (
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">Smart Geo-fencing Demo</h3>
              <p className="text-muted-foreground">Toggle between safe and warning zones</p>
            </div>
            
            <div className="relative bg-muted rounded-xl p-6 h-64">
              {/* Mock Map */}
              <div className="absolute inset-4 bg-primary/10 rounded-lg flex items-center justify-center">
                <motion.div 
                  className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${
                    geoFenceStatus === 'safe' ?'bg-success border-success text-success-foreground' :'bg-warning border-warning text-warning-foreground'
                  }`}
                  animate={{
                    scale: geoFenceStatus === 'warning' ? [1, 1.1, 1] : 1,
                    backgroundColor: geoFenceStatus === 'safe' ? '#10b981' : '#f59e0b',
                    borderColor: geoFenceStatus === 'safe' ? '#10b981' : '#f59e0b'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon name="MapPin" size={24} />
                </motion.div>
              </div>
              
              {/* Zone Indicator */}
              <motion.div 
                className="absolute top-4 left-4"
                key={geoFenceStatus}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  geoFenceStatus === 'safe' ?'bg-success text-success-foreground' :'bg-warning text-warning-foreground'
                }`}>
                  {geoFenceStatus === 'safe' ? 'Safe Zone' : 'Warning Zone'}
                </div>
              </motion.div>
              
              {/* Status Message */}
              <motion.div 
                className="absolute bottom-4 left-4 right-4"
                key={`status-${geoFenceStatus}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-card border border-border rounded-lg p-3 text-sm">
                  {geoFenceStatus === 'safe' ?'Tourist is within designated safe area. All systems normal.' :'Tourist has entered a warning zone. Authorities have been notified.'
                  }
                </div>
              </motion.div>
            </div>
            
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button onClick={toggleGeoFence} variant="outline">
                  Simulate Zone Change
                </Button>
              </motion.div>
            </div>
          </motion.div>
        );

      case 'ai-chat':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">AI Assistant Demo</h3>
              <p className="text-muted-foreground">Multilingual emergency assistance</p>
            </div>
            <div className="bg-muted rounded-xl p-4 h-64 overflow-y-auto">
              <div className="space-y-3">
                {mockChatMessages?.map((msg, index) => (
                  <div key={index} className={`flex ${msg?.sender === 'Tourist' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      msg?.sender === 'Tourist' ?'bg-primary text-primary-foreground' :'bg-card border border-border text-foreground'
                    }`}>
                      <div className="font-medium text-xs mb-1 opacity-70">
                        {msg?.sender} • {msg?.time}
                      </div>
                      <div>{msg?.message}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-card border border-border rounded-lg px-3 py-2 text-sm text-muted-foreground">
                Type your emergency message...
              </div>
              <Button size="sm">
                <Icon name="Send" size={16} />
              </Button>
            </div>
          </div>
        );

      case 'blockchain-id':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">Blockchain Identity Demo</h3>
              <p className="text-muted-foreground">Secure, privacy-preserving identity verification</p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Icon name="User" size={20} className="text-primary" />
                  <span className="font-medium text-foreground">Tourist Identity</span>
                  <div className="ml-auto">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Verification Status:</span>
                    <span className="text-success font-medium">Verified</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Blockchain Hash:</span>
                    <span className="font-mono text-xs">0x7f9a...b2c4</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Privacy Level:</span>
                    <span className="text-primary font-medium">Maximum</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-success/10 border border-success/20 rounded-lg p-3 text-center">
                  <Icon name="Shield" size={24} className="text-success mx-auto mb-2" />
                  <div className="text-sm font-medium text-success">Encrypted</div>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 text-center">
                  <Icon name="Lock" size={24} className="text-primary mx-auto mb-2" />
                  <div className="text-sm font-medium text-primary">Immutable</div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="py-24 bg-card/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <AnimatedSection direction="up" delay={0.2}>
          <div className="text-center mb-16">
            <motion.div 
              className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Icon name="Zap" size={16} />
              <span>Interactive Features</span>
            </motion.div>
            <h2 className="text-section font-bold text-foreground mb-4">
              Experience Our Safety Technology
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Test our core safety features through interactive demonstrations. 
              See how our AI-powered system protects tourists in real-time.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Feature Selection */}
          <AnimatedSection direction="left" delay={0.4} stagger={0.1}>
            <div className="space-y-3">
              {demoFeatures?.map((feature) => (
                <motion.button
                  key={feature?.id}
                  onClick={() => setActiveDemo(feature?.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                    activeDemo === feature?.id
                      ? 'border-primary bg-primary/5 shadow-government'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  animate={{
                    borderColor: activeDemo === feature?.id ? 'var(--color-primary)' : 'var(--color-border)',
                    backgroundColor: activeDemo === feature?.id ? 'rgba(30, 64, 175, 0.05)' : 'var(--color-card)'
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start space-x-3">
                    <motion.div 
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        activeDemo === feature?.id ? 'bg-primary text-primary-foreground' : 'bg-muted'
                      }`}
                      animate={{
                        backgroundColor: activeDemo === feature?.id ? 'var(--color-primary)' : 'var(--color-muted)',
                        color: activeDemo === feature?.id ? 'white' : 'var(--color-foreground)'
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon name={feature?.icon} size={20} className={activeDemo === feature?.id ? '' : feature?.color} />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{feature?.name}</h3>
                      <p className="text-sm text-muted-foreground">{feature?.description}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </AnimatedSection>

          {/* Demo Area */}
          <div className="lg:col-span-2">
            <motion.div 
              className="bg-card border border-border rounded-xl p-8 min-h-[400px]"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDemo}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderDemo()}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Ready to See the Full System in Action?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Schedule a personalized demo with our team to explore all features, 
              integration options, and see how SafeGuard Tourist can enhance your destination's safety.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="pulse-subtle">
                <Icon name="Calendar" size={20} />
                Schedule Full Demo
              </Button>
              <Button variant="outline" size="lg">
                <Icon name="Download" size={20} />
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFeatures;