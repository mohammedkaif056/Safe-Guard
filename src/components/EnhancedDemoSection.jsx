import React from 'react';
import { motion } from 'framer-motion';
import VideoBackground from '../../components/ui/VideoBackground';
import OptimizedVideoBackground from '../../components/ui/OptimizedVideoBackground';
import ScrollReveal from '../../components/ui/ScrollReveal';
import AnimatedCounter from '../../components/ui/AnimatedCounter';
import AnimatedSection from '../../components/ui/AnimatedSection';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const EnhancedDemoSection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Enhanced Video Background Demo */}
        <ScrollReveal direction="up" distance={60} delay={0.2}>
          <div className="text-center mb-16">
            <motion.div 
              className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Icon name="Video" size={16} />
              <span>Enhanced Video Background</span>
            </motion.div>
            <h2 className="text-section font-bold text-foreground mb-4">
              Optimized Video Performance
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Experience our enhanced video background with lazy loading, compression optimization, 
              and smooth animations across all devices.
            </p>
          </div>
        </ScrollReveal>

        {/* Video Comparison */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Standard Video Background */}
          <ScrollReveal direction="left" distance={50} delay={0.4}>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Standard Video Background</h3>
              <div className="relative h-64 rounded-xl overflow-hidden">
                <VideoBackground
                  videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  fallbackImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                  overlayOpacity={0.3}
                  className="h-full"
                  lazy={true}
                >
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                      <Icon name="Play" size={48} className="mx-auto mb-4" />
                      <p className="text-lg font-semibold">Standard Implementation</p>
                    </div>
                  </div>
                </VideoBackground>
              </div>
            </div>
          </ScrollReveal>

          {/* Optimized Video Background */}
          <ScrollReveal direction="right" distance={50} delay={0.6}>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Optimized Video Background</h3>
              <div className="relative h-64 rounded-xl overflow-hidden">
                <OptimizedVideoBackground
                  videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  fallbackImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                  overlayOpacity={0.3}
                  className="h-full"
                  lazy={true}
                  quality="auto"
                >
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                      <Icon name="Zap" size={48} className="mx-auto mb-4" />
                      <p className="text-lg font-semibold">Performance Optimized</p>
                    </div>
                  </div>
                </OptimizedVideoBackground>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Animated Counters Demo */}
        <ScrollReveal direction="up" distance={40} delay={0.8}>
          <div className="bg-card border border-border rounded-xl p-8 mb-16">
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-foreground mb-2">Animated Metrics</h3>
              <p className="text-muted-foreground">Watch our counters animate with smooth transitions</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name="Shield" size={24} className="text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  <AnimatedCounter
                    end={99.7}
                    format="percentage"
                    decimals={1}
                    duration={2}
                    delay={0.5}
                  />
                </div>
                <div className="text-sm text-muted-foreground">Safety Accuracy</div>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name="Users" size={24} className="text-secondary" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  <AnimatedCounter
                    end={2000000}
                    format="number"
                    suffix="+"
                    duration={2.5}
                    delay={0.7}
                  />
                </div>
                <div className="text-sm text-muted-foreground">Tourists Protected</div>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name="Clock" size={24} className="text-accent" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  <AnimatedCounter
                    end={15}
                    format="time"
                    duration={1.5}
                    delay={0.9}
                  />
                </div>
                <div className="text-sm text-muted-foreground">Response Time</div>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Icon name="TrendingUp" size={24} className="text-success" />
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">
                  <AnimatedCounter
                    end={99.99}
                    format="percentage"
                    decimals={2}
                    duration={2}
                    delay={1.1}
                  />
                </div>
                <div className="text-sm text-muted-foreground">System Uptime</div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Scroll Animations Demo */}
        <ScrollReveal direction="up" distance={60} delay={1.0}>
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-xl font-bold text-foreground mb-2">Scroll-Based Animations</h3>
              <p className="text-muted-foreground">Smooth animations triggered by scroll position</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <ScrollReveal direction="left" distance={40} delay={1.2}>
                <div className="bg-card border border-border rounded-lg p-6 text-center">
                  <Icon name="Eye" size={32} className="text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-foreground mb-2">Fade In</h4>
                  <p className="text-sm text-muted-foreground">Elements appear smoothly as you scroll</p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal direction="up" distance={40} delay={1.4}>
                <div className="bg-card border border-border rounded-lg p-6 text-center">
                  <Icon name="ArrowUp" size={32} className="text-secondary mx-auto mb-4" />
                  <h4 className="font-semibold text-foreground mb-2">Slide Up</h4>
                  <p className="text-sm text-muted-foreground">Content slides in from below</p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal direction="right" distance={40} delay={1.6}>
                <div className="bg-card border border-border rounded-lg p-6 text-center">
                  <Icon name="ArrowRight" size={32} className="text-accent mx-auto mb-4" />
                  <h4 className="font-semibold text-foreground mb-2">Slide Right</h4>
                  <p className="text-sm text-muted-foreground">Elements enter from the left</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>

        {/* Performance Features */}
        <ScrollReveal direction="up" distance={50} delay={1.8}>
          <div className="mt-16 text-center">
            <h3 className="text-xl font-bold text-foreground mb-4">Performance Optimizations</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Icon name="Zap" size={24} className="text-primary mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">GPU Acceleration</div>
                <div className="text-xs text-muted-foreground">Hardware-accelerated animations</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Icon name="Download" size={24} className="text-secondary mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">Lazy Loading</div>
                <div className="text-xs text-muted-foreground">Load content on demand</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Icon name="Smartphone" size={24} className="text-accent mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">Mobile Optimized</div>
                <div className="text-xs text-muted-foreground">Responsive video scaling</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-center">
                <Icon name="Shield" size={24} className="text-success mx-auto mb-2" />
                <div className="text-sm font-medium text-foreground">Fallback Support</div>
                <div className="text-xs text-muted-foreground">Image fallbacks for slow connections</div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* CTA Section */}
        <ScrollReveal direction="scale" distance={20} delay={2.0}>
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Ready to Implement These Features?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                All components are production-ready and optimized for performance. 
                Replace the sample video URLs with your own compressed videos.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="pulse-subtle">
                  <Icon name="Code" size={20} />
                  View Source Code
                </Button>
                <Button variant="outline" size="lg">
                  <Icon name="Download" size={20} />
                  Download Components
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default EnhancedDemoSection;
