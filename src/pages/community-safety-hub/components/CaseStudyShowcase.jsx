import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CaseStudyShowcase = () => {
  const [selectedCase, setSelectedCase] = useState(0);

  const caseStudies = [
    {
      id: 1,
      title: "Jaipur Pink City Festival Safety Transformation",
      location: "Jaipur, Rajasthan",
      duration: "6 months implementation",
      image: "https://images.unsplash.com/photo-1599661046827-dacde6976549?w=600&h=400&fit=crop",
      challenge: "Managing tourist safety during high-density cultural festivals with limited traditional security infrastructure.",
      solution: "Deployed AI-powered crowd monitoring, real-time density alerts, and multilingual emergency response system.",
      results: {
        incidentReduction: 78,
        responseTimeImprovement: 65,
        touristSatisfaction: 94,
        economicImpact: "₹2.3 Cr"
      },
      keyMetrics: [
        { label: "Tourists Monitored", value: "45,000+", icon: "Users" },
        { label: "Emergency Responses", value: "23", icon: "AlertTriangle" },
        { label: "Prevented Incidents", value: "156", icon: "Shield" },
        { label: "Languages Supported", value: "12", icon: "Globe" }
      ],
      timeline: [
        { phase: "Planning & Setup", duration: "2 weeks", status: "completed" },
        { phase: "AI Training", duration: "4 weeks", status: "completed" },
        { phase: "Pilot Testing", duration: "3 weeks", status: "completed" },
        { phase: "Full Deployment", duration: "1 week", status: "completed" },
        { phase: "Optimization", duration: "Ongoing", status: "active" }
      ],
      testimonial: {
        quote: "SafeGuard Tourist transformed our festival management. We can now ensure tourist safety while preserving the authentic cultural experience.",
        author: "Dr. Priya Sharma",
        role: "Director, Rajasthan Tourism Board"
      }
    },
    {
      id: 2,
      title: "Kerala Backwater Safety Network",
      location: "Alleppey & Kumarakom, Kerala",
      duration: "4 months implementation",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&h=400&fit=crop",
      challenge: "Ensuring tourist safety across remote backwater locations with limited connectivity and emergency access.",
      solution: "Implemented satellite-based tracking, weather integration, and local community alert network.",
      results: {
        incidentReduction: 85,
        responseTimeImprovement: 72,
        touristSatisfaction: 96,
        economicImpact: "₹1.8 Cr"
      },
      keyMetrics: [
        { label: "Waterways Covered", value: "120 km", icon: "Waves" },
        { label: "Houseboats Monitored", value: "340", icon: "Ship" },
        { label: "Weather Alerts Sent", value: "1,200+", icon: "Cloud" },
        { label: "Community Partners", value: "85", icon: "Users" }
      ],
      timeline: [
        { phase: "Stakeholder Alignment", duration: "3 weeks", status: "completed" },
        { phase: "Infrastructure Setup", duration: "5 weeks", status: "completed" },
        { phase: "Community Training", duration: "2 weeks", status: "completed" },
        { phase: "System Integration", duration: "4 weeks", status: "completed" },
        { phase: "Continuous Monitoring", duration: "Ongoing", status: "active" }
      ],
      testimonial: {
        quote: "The integration with local communities created a safety network that feels natural and non-intrusive to tourists.",
        author: "Ravi Menon",
        role: "Kerala Backwater Tourism Association"
      }
    },
    {
      id: 3,
      title: "Goa Beach Safety Revolution",
      location: "North & South Goa",
      duration: "8 months implementation",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&h=400&fit=crop",
      challenge: "Addressing water safety, nightlife security, and medical emergencies across 50+ beach locations.",
      solution: "Deployed geo-fenced safety zones, 24/7 medical response network, and nightlife safety coordination.",
      results: {
        incidentReduction: 72,
        responseTimeImprovement: 58,
        touristSatisfaction: 91,
        economicImpact: "₹4.1 Cr"
      },
      keyMetrics: [
        { label: "Beaches Covered", value: "52", icon: "Sun" },
        { label: "Nightlife Venues", value: "180", icon: "Moon" },
        { label: "Medical Responses", value: "340", icon: "Heart" },
        { label: "Water Rescues", value: "28", icon: "Waves" }
      ],
      timeline: [
        { phase: "Beach Assessment", duration: "2 weeks", status: "completed" },
        { phase: "Technology Deployment", duration: "6 weeks", status: "completed" },
        { phase: "Lifeguard Integration", duration: "3 weeks", status: "completed" },
        { phase: "Venue Partnerships", duration: "4 weeks", status: "completed" },
        { phase: "24/7 Operations", duration: "Ongoing", status: "active" }
      ],
      testimonial: {
        quote: "Tourist confidence in Goa's safety has never been higher. Our destination reputation has significantly improved.",
        author: "Maria D\'Souza",
        role: "Goa Tourism Development Corporation"
      }
    }
  ];

  const currentCase = caseStudies?.[selectedCase];

  return (
    <div className="bg-card rounded-xl p-8 shadow-elevated">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-3">
          Destination Transformation Case Studies
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover how SafeGuard Tourist has revolutionized safety across India's most popular 
          tourist destinations, creating measurable improvements in both safety and economic outcomes.
        </p>
      </div>
      {/* Case Study Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {caseStudies?.map((study, index) => (
          <button
            key={study?.id}
            onClick={() => setSelectedCase(index)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedCase === index
                ? 'bg-primary text-primary-foreground shadow-government'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            {study?.location}
          </button>
        ))}
      </div>
      {/* Main Case Study Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Image and Overview */}
        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-lg">
            <Image
              src={currentCase?.image}
              alt={currentCase?.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-xl font-bold mb-1">{currentCase?.title}</h4>
              <p className="text-sm opacity-90">{currentCase?.duration}</p>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="space-y-4">
            <div className="bg-error/5 border border-error/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-error mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Challenge</h5>
                  <p className="text-sm text-muted-foreground">{currentCase?.challenge}</p>
                </div>
              </div>
            </div>

            <div className="bg-success/5 border border-success/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Lightbulb" size={20} className="text-success mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="font-semibold text-foreground mb-2">Solution</h5>
                  <p className="text-sm text-muted-foreground">{currentCase?.solution}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Metrics and Results */}
        <div className="space-y-6">
          {/* Key Results */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-success/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-success mb-1">
                {currentCase?.results?.incidentReduction}%
              </div>
              <div className="text-xs text-muted-foreground">Incident Reduction</div>
            </div>
            <div className="bg-primary/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary mb-1">
                {currentCase?.results?.responseTimeImprovement}%
              </div>
              <div className="text-xs text-muted-foreground">Response Improvement</div>
            </div>
            <div className="bg-secondary/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-secondary mb-1">
                {currentCase?.results?.touristSatisfaction}%
              </div>
              <div className="text-xs text-muted-foreground">Tourist Satisfaction</div>
            </div>
            <div className="bg-innovation/10 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-innovation mb-1">
                {currentCase?.results?.economicImpact}
              </div>
              <div className="text-xs text-muted-foreground">Economic Impact</div>
            </div>
          </div>

          {/* Key Metrics */}
          <div>
            <h5 className="font-semibold text-foreground mb-3">Key Metrics</h5>
            <div className="space-y-3">
              {currentCase?.keyMetrics?.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name={metric?.icon} size={16} className="text-primary" />
                    <span className="text-sm text-muted-foreground">{metric?.label}</span>
                  </div>
                  <span className="font-semibold text-foreground">{metric?.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h5 className="font-semibold text-foreground mb-3">Implementation Timeline</h5>
            <div className="space-y-2">
              {currentCase?.timeline?.map((phase, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                    phase?.status === 'completed' ? 'bg-success' :
                    phase?.status === 'active' ? 'bg-primary animate-pulse' : 'bg-muted-foreground'
                  }`}></div>
                  <div className="flex-1 flex items-center justify-between">
                    <span className="text-sm text-foreground">{phase?.phase}</span>
                    <span className="text-xs text-muted-foreground">{phase?.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Testimonial */}
      <div className="mt-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-6 border border-primary/20">
        <div className="flex items-start space-x-4">
          <Icon name="Quote" size={24} className="text-primary/40 flex-shrink-0 mt-1" />
          <div>
            <blockquote className="text-foreground mb-3 italic">
              "{currentCase?.testimonial?.quote}"
            </blockquote>
            <div className="text-sm">
              <div className="font-semibold text-foreground">{currentCase?.testimonial?.author}</div>
              <div className="text-muted-foreground">{currentCase?.testimonial?.role}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyShowcase;