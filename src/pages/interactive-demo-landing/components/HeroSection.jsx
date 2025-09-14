import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import PhoneMockup from '../../tourist-mobile-experience/components/PhoneMockup';
import AppScreen from '../../tourist-mobile-experience/components/AppScreen';

const HeroSection = () => {
  const [currentMetric, setCurrentMetric] = useState(0);
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: true, margin: "-100px" });
  const controls = useAnimation();
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);

  const metrics = [
    { 
      value: "99.7%", 
      label: "Emergency Response Accuracy", 
      icon: "Shield"
    },
    { 
      value: "2M+", 
      label: "Tourists Protected", 
      icon: "Users"
    },
    { 
      value: "24/7", 
      label: "AI Monitoring", 
      icon: "Eye"
    },
    { 
      value: "15sec", 
      label: "Average Alert Time", 
      icon: "Clock"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const slideInVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const staggerVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMetric((prev) => (prev + 1) % metrics.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [metrics.length]);

  return (
    <section ref={heroRef} className="relative min-h-screen overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        >
          <source src="/videos/safe.mp4" type="video/mp4" />
        </video>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 min-h-screen flex items-center">
        <motion.div 
          className="w-full"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <motion.div className="space-y-8" variants={itemVariants}>
              {/* Badge */}
              <motion.div 
                className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium border border-white/20"
                variants={staggerVariants}
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "rgba(255,255,255,0.15)",
                  transition: { duration: 0.2 }
                }}
              >
                <Icon name="Zap" size={16} />
                <span>AI-Powered Safety Intelligence</span>
              </motion.div>

              {/* Main Headline */}
              <motion.div className="space-y-4" variants={itemVariants}>
                <motion.h1 
                  className="text-hero font-bold text-white leading-tight"
                  variants={slideInVariants}
                >
                  Smart Safety,
                  <motion.span 
                    className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 block"
                    variants={itemVariants}
                  >
                    Pure Software
                  </motion.span>
                </motion.h1>
                <motion.p 
                  className="text-xl text-white/90 leading-relaxed max-w-lg"
                  variants={itemVariants}
                >
                  AI-first Tourist Safety Monitoring — Secure, Scalable, Software-Only.
                </motion.p>
              </motion.div>

              {/* CTAs */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                variants={itemVariants}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-white/90 pulse-subtle"
                  >
                    <Icon name="Play" size={20} />
                    Explore Demo
                  </Button>
                </motion.div>
              </motion.div>

              {/* Rotating Metrics */}
              <motion.div 
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02, 
                  backgroundColor: "rgba(255,255,255,0.15)",
                  transition: { duration: 0.2 }
                }}
              >
                <div className="flex items-center space-x-4">
                  <motion.div 
                    className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Icon name={metrics[currentMetric]?.icon} size={24} className="text-white" />
                  </motion.div>
                  <div>
                    <motion.div 
                      className="text-2xl font-bold text-white"
                      key={currentMetric}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {metrics[currentMetric]?.value}
                    </motion.div>
                    <div className="text-sm text-white/80">
                      {metrics[currentMetric]?.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - AI Demo Video */}
            <motion.div 
              className="relative"
              variants={itemVariants}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.div 
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl shadow-modal p-6 relative z-10"
                whileHover={{ scale: 1.02, y: -5, transition: { duration: 0.2 } }}
              >
                <div className="mb-4">
                  <div className="inline-flex items-center space-x-2">
                    <Icon name="Play" size={20} className="text-white" />
                    <h3 className="font-semibold text-white">See It in Action</h3>
                  </div>
                  <p className="text-sm text-white/80 mt-2">
                    Watch a quick AI-generated demo of our platform capabilities.
                  </p>
                </div>
                {/* Responsive 16:9 video wrapper */}
                <div className="relative w-full pb-[56.25%] rounded-lg overflow-hidden bg-black/40">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="C:\Users\mdkai\Desktop\safeguard_tourist\Vidoes\SafeGuard Tourist - Interactive Demo _ AI-Powered Tourist Safety Platform and 3 more pages - Personal - Microsoft​ Edge 2025-09-12 21-42-54.mp4"
                    title="AI Demo of Our Platform"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      {/* Mobile App section moved to page-level to avoid video background */}
    </section>
  );
};

export default HeroSection;