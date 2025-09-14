import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import AnimatedSection from '../../../components/ui/AnimatedSection';
import AnimatedCounter from '../../../components/ui/AnimatedCounter';

const SystemArchitecture = () => {
  const [activeModule, setActiveModule] = useState(0);
  const [dataFlow, setDataFlow] = useState(0);

  const aiModules = [
    {
      id: 'location-ai',
      name: 'Location Intelligence',
      icon: 'MapPin',
      description: 'Real-time location analysis with geo-fencing and risk assessment',
      features: ['GPS Tracking', 'Geo-fence Alerts', 'Risk Zone Detection'],
      color: 'text-primary'
    },
    {
      id: 'emergency-ai',
      name: 'Emergency Response',
      icon: 'AlertTriangle',
      description: 'Instant panic button processing with automated emergency protocols',
      features: ['Panic Detection', 'Auto-dispatch', 'Response Coordination'],
      color: 'text-error'
    },
    {
      id: 'identity-ai',
      name: 'Blockchain Identity',
      icon: 'Shield',
      description: 'Secure identity verification using blockchain technology',
      features: ['Identity Verification', 'Privacy Protection', 'Secure Access'],
      color: 'text-secondary'
    },
    {
      id: 'prediction-ai',
      name: 'Predictive Analytics',
      icon: 'TrendingUp',
      description: 'AI-powered risk prediction and safety recommendations',
      features: ['Risk Prediction', 'Safety Scoring', 'Trend Analysis'],
      color: 'text-accent'
    }
  ];

  const dataFlowSteps = [
    { step: 1, label: 'Tourist Location', icon: 'MapPin', description: 'GPS coordinates captured' },
    { step: 2, label: 'AI Processing', icon: 'Brain', description: 'Risk analysis performed' },
    { step: 3, label: 'Safety Score', icon: 'BarChart3', description: 'Score calculated' },
    { step: 4, label: 'Alert System', icon: 'Bell', description: 'Notifications sent' }
  ];

  useEffect(() => {
    const moduleInterval = setInterval(() => {
      setActiveModule((prev) => (prev + 1) % aiModules?.length);
    }, 4000);

    const flowInterval = setInterval(() => {
      setDataFlow((prev) => (prev + 1) % dataFlowSteps?.length);
    }, 2000);

    return () => {
      clearInterval(moduleInterval);
      clearInterval(flowInterval);
    };
  }, []);

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <AnimatedSection direction="up" delay={0.2}>
          <div className="text-center mb-16">
            <motion.div 
              className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Icon name="Cpu" size={16} />
              <span>System Architecture</span>
            </motion.div>
            <h2 className="text-section font-bold text-foreground mb-4">
              10 Core AI Modules Working in Harmony
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our intelligent safety ecosystem processes millions of data points in real-time, 
              creating an invisible protective layer around every tourist.
            </p>
          </div>
        </AnimatedSection>

        {/* AI Modules Grid */}
        <AnimatedSection direction="up" delay={0.4} stagger={0.1}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {aiModules?.map((module, index) => (
              <motion.div
                key={module.id}
                className={`bg-card border rounded-xl p-6 cursor-pointer ${
                  activeModule === index
                    ? 'border-primary shadow-elevated'
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setActiveModule(index)}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  scale: activeModule === index ? 1.05 : 1,
                  borderColor: activeModule === index ? 'var(--color-primary)' : 'var(--color-border)'
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <motion.div 
                    className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center ${
                      activeModule === index ? 'bg-primary text-primary-foreground' : ''
                    }`}
                    animate={{
                      backgroundColor: activeModule === index ? 'var(--color-primary)' : 'rgba(30, 64, 175, 0.1)',
                      color: activeModule === index ? 'white' : 'var(--color-primary)'
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon 
                      name={module.icon} 
                      size={24} 
                      className={activeModule === index ? 'text-primary-foreground' : module.color}
                    />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-foreground">{module.name}</h3>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">
                  {module.description}
                </p>
                
                <div className="space-y-2">
                  {module.features?.map((feature, idx) => (
                    <motion.div 
                      key={idx} 
                      className="flex items-center space-x-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Data Flow Visualization */}
        <AnimatedSection direction="up" delay={0.6}>
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-foreground mb-2">
                Real-time Data Flow
              </h3>
              <p className="text-muted-foreground">
                Watch how tourist data flows through our AI pipeline
              </p>
            </div>

            <div className="flex items-center justify-between relative">
              {/* Connection Lines */}
              <motion.div 
                className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              />
              
              {dataFlowSteps?.map((step, index) => (
                <motion.div 
                  key={step?.step} 
                  className="relative z-10 flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
                >
                  <motion.div 
                    className={`w-16 h-16 rounded-full border-4 flex items-center justify-center ${
                      dataFlow === index
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-muted-foreground'
                    }`}
                    animate={{
                      scale: dataFlow === index ? 1.1 : 1,
                      borderColor: dataFlow === index ? 'var(--color-primary)' : 'var(--color-border)',
                      backgroundColor: dataFlow === index ? 'var(--color-primary)' : 'var(--color-card)'
                    }}
                    transition={{ duration: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Icon name={step?.icon} size={24} />
                  </motion.div>
                  
                  <div className="mt-4 text-center max-w-24">
                    <div className={`text-sm font-medium ${
                      dataFlow === index ? 'text-primary' : 'text-foreground'
                    }`}>
                      {step?.label}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {step?.description}
                    </div>
                  </div>

                  {/* Animated Pulse */}
                  {dataFlow === index && (
                    <motion.div 
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-2 border-primary"
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Processing Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-border">
              {[
                { label: 'Data Points/sec', value: 50000, suffix: '+', icon: 'Activity' },
                { label: 'Processing Speed', value: '<100ms', icon: 'Zap' },
                { label: 'Accuracy Rate', value: 99.7, suffix: '%', icon: 'Target' },
                { label: 'Uptime', value: 99.99, suffix: '%', icon: 'Clock' }
              ]?.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon name={stat?.icon} size={16} className="text-primary" />
                  </motion.div>
                  <div className="text-lg font-bold text-foreground">
                    {typeof stat.value === 'number' ? (
                      <AnimatedCounter 
                        end={stat.value} 
                        suffix={stat.suffix}
                        duration={2}
                        delay={1.5 + index * 0.2}
                      />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat?.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default SystemArchitecture;