import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import InteractiveWorldMap from './components/InteractiveWorldMap';
import TestimonialCarousel from './components/TestimonialCarousel';
import CaseStudyShowcase from './components/CaseStudyShowcase';
import EmergencyResponseStories from './components/EmergencyResponseStories';
import SafetyStatisticsVisualization from './components/SafetyStatisticsVisualization';
import CommunityImpactSection from './components/CommunityImpactSection';
import Icon from '../../components/AppIcon';

const CommunityHub = () => {
  const heroStats = [
    { label: 'Destinations Protected', value: '50+', icon: 'MapPin', color: 'text-primary' },
    { label: 'Tourists Safeguarded', value: '2.3M+', icon: 'Users', color: 'text-secondary' },
    { label: 'Incidents Prevented', value: '15,600+', icon: 'Shield', color: 'text-success' },
    { label: 'Emergency Responses', value: '1,240+', icon: 'Zap', color: 'text-warning' }
  ];

  const impactHighlights = [
    {
      title: 'Real-World Safety Impact',
      description: 'Measurable improvements in tourist safety across India\'s most popular destinations',
      icon: 'TrendingUp',
      color: 'text-success'
    },
    {
      title: 'Community-Driven Success',
      description: 'Local communities, government agencies, and tourists working together for safety',
      icon: 'Users',
      color: 'text-secondary'
    },
    {
      title: 'Transparent Results',
      description: 'Open data and anonymized case studies demonstrating platform effectiveness',
      icon: 'Eye',
      color: 'text-primary'
    },
    {
      title: 'Continuous Innovation',
      description: 'Evolving safety solutions based on real-world feedback and emerging needs',
      icon: 'Lightbulb',
      color: 'text-innovation'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Community Safety Hub - SafeGuard Tourist | Real Impact Stories & Success Metrics</title>
        <meta name="description" content="Discover real-world safety impact through anonymized case studies, tourist testimonials, and measurable outcomes. See how SafeGuard Tourist transforms destination safety across India." />
        <meta name="keywords" content="tourist safety success stories, destination safety case studies, emergency response testimonials, community safety impact, tourism safety metrics" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/10 via-secondary/5 to-innovation/10 py-20">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="CheckCircle" size={16} />
                <span>Proven Safety Impact</span>
              </div>
              
              <h1 className="text-hero font-bold text-foreground mb-6">
                Community Safety Hub
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Discover the real-world impact of SafeGuard Tourist through authentic success stories, 
                measurable safety improvements, and community testimonials from across India's most beloved destinations.
              </p>

              {/* Hero Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {heroStats?.map((stat, index) => (
                  <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-government">
                    <div className="flex items-center justify-center mb-3">
                      <Icon name={stat?.icon} size={24} className={stat?.color} />
                    </div>
                    <div className="text-2xl font-bold text-foreground mb-1">
                      {stat?.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat?.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {impactHighlights?.map((highlight, index) => (
                <div key={index} className="bg-white/60 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <div className="flex items-center space-x-3 mb-3">
                    <Icon name={highlight?.icon} size={20} className={highlight?.color} />
                    <h3 className="font-semibold text-foreground">{highlight?.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {highlight?.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive World Map Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <InteractiveWorldMap />
          </div>
        </section>

        {/* Testimonial Carousel Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <TestimonialCarousel />
          </div>
        </section>

        {/* Case Study Showcase Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <CaseStudyShowcase />
          </div>
        </section>

        {/* Emergency Response Stories Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="max-w-7xl mx-auto px-6">
            <EmergencyResponseStories />
          </div>
        </section>

        {/* Safety Statistics Visualization Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <SafetyStatisticsVisualization />
          </div>
        </section>

        {/* Community Impact Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <CommunityImpactSection />
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border border-white/20">
              <Icon name="Users" size={48} color="white" className="mx-auto mb-6" />
              
              <h2 className="text-3xl font-bold text-white mb-4">
                Join the Safety Success Story
              </h2>
              
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Become part of the growing community of destinations, tourists, and stakeholders 
                creating a safer, more confident travel experience across India.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors shadow-elevated">
                  Share Your Success Story
                </button>
                <button className="text-white border-2 border-white/30 px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                  Download Impact Report
                </button>
              </div>

              <div className="mt-8 flex items-center justify-center space-x-8 text-white/80">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} />
                  <span className="text-sm">Privacy Protected</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="CheckCircle" size={16} />
                  <span className="text-sm">Verified Impact</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Globe" size={16} />
                  <span className="text-sm">Global Recognition</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-card border-t border-border py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <Icon name="Shield" size={24} color="white" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground">SafeGuard Tourist</div>
                    <div className="text-sm text-muted-foreground">Community Safety Hub</div>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 max-w-md">
                  Transforming tourist safety through community collaboration, 
                  intelligent technology, and measurable impact across India's destinations.
                </p>
                <div className="flex items-center space-x-4">
                  <button className="p-2 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                    <Icon name="Twitter" size={16} className="text-muted-foreground" />
                  </button>
                  <button className="p-2 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                    <Icon name="Linkedin" size={16} className="text-muted-foreground" />
                  </button>
                  <button className="p-2 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                    <Icon name="Youtube" size={16} className="text-muted-foreground" />
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-4">Success Stories</h4>
                <div className="space-y-2">
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Destination Case Studies
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Tourist Testimonials
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Emergency Responses
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Community Impact
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-4">Get Involved</h4>
                <div className="space-y-2">
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Share Your Story
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Community Guidelines
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Impact Reports
                  </a>
                  <a href="#" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Contact Us
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between">
              <div className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} SafeGuard Tourist. All rights reserved.
              </div>
              <div className="flex items-center space-x-6 mt-4 md:mt-0">
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Data Protection
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default CommunityHub;