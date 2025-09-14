import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CommunityImpactSection = () => {
  const [selectedImpact, setSelectedImpact] = useState('economic');

  const impactCategories = [
    {
      id: 'economic',
      title: 'Economic Growth',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      id: 'social',
      title: 'Social Development',
      icon: 'Users',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20'
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure',
      icon: 'Building',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      id: 'reputation',
      title: 'Destination Reputation',
      icon: 'Award',
      color: 'text-innovation',
      bgColor: 'bg-innovation/10',
      borderColor: 'border-innovation/20'
    }
  ];

  const impactData = {
    economic: {
      title: 'Strengthening Local Tourism Economies',
      description: 'SafeGuard Tourist creates a positive economic cycle by building destination confidence, attracting safety-conscious travelers, and supporting local businesses through increased tourist flow.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      keyMetrics: [
        { label: 'Tourism Revenue Increase', value: '₹127 Cr', change: '+23%', icon: 'IndianRupee' },
        { label: 'Local Business Growth', value: '2,340', change: '+18%', icon: 'Store' },
        { label: 'Employment Created', value: '8,750', change: '+15%', icon: 'Briefcase' },
        { label: 'Investment Attracted', value: '₹45 Cr', change: '+31%', icon: 'TrendingUp' }
      ],
      benefits: [
        {
          title: 'Increased Tourist Confidence',
          description: 'Safety assurance leads to longer stays and higher spending per tourist',
          impact: '23% increase in average tourist expenditure'
        },
        {
          title: 'Destination Marketing Advantage',
          description: 'Safety credentials become a key differentiator in tourism marketing',
          impact: 'Featured in 45+ international travel safety guides'
        },
        {
          title: 'Local Business Ecosystem',
          description: 'Hotels, restaurants, and tour operators benefit from increased tourist flow',
          impact: '2,340 local businesses report revenue growth'
        },
        {
          title: 'Investment Climate Improvement',
          description: 'Enhanced safety reputation attracts tourism infrastructure investment',
          impact: '₹45 Cr in new tourism infrastructure projects'
        }
      ],
      testimonials: [
        {
          quote: "Our hotel occupancy increased by 35% after SafeGuard Tourist implementation. Guests specifically mention feeling safer.",
          author: "Rajesh Kumar",
          role: "Hotel Owner, Jaipur"
        },
        {
          quote: "International tour operators now prefer our destination because of the safety infrastructure.",
          author: "Priya Nair",
          role: "Tour Operator, Kerala"
        }
      ]
    },
    social: {
      title: 'Building Stronger Communities',
      description: 'The platform creates a collaborative safety network that brings together local communities, government agencies, and tourists in a shared commitment to safety and hospitality.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop',
      keyMetrics: [
        { label: 'Community Volunteers', value: '12,500', change: '+67%', icon: 'Heart' },
        { label: 'Local Partnerships', value: '890', change: '+42%', icon: 'Handshake' },
        { label: 'Cultural Exchanges', value: '25,600', change: '+28%', icon: 'Globe' },
        { label: 'Safety Training Programs', value: '340', change: '+55%', icon: 'GraduationCap' }
      ],
      benefits: [
        {
          title: 'Community Engagement',
          description: 'Local residents become active participants in tourist safety and hospitality',
          impact: '12,500 community volunteers registered'
        },
        {
          title: 'Cultural Bridge Building',
          description: 'Enhanced interactions between tourists and local communities',
          impact: '25,600 positive cultural exchange experiences'
        },
        {
          title: 'Skills Development',
          description: 'Training programs enhance local capabilities in tourism and safety',
          impact: '340 community training programs conducted'
        },
        {
          title: 'Social Cohesion',
          description: 'Shared safety goals strengthen community bonds and pride',
          impact: '89% increase in community participation'
        }
      ],
      testimonials: [
        {
          quote: "Being part of the SafeGuard network makes me proud to help tourists experience our culture safely.",
          author: "Meera Devi",
          role: "Community Volunteer, Pushkar"
        },
        {
          quote: "The training programs helped our youth develop valuable skills in hospitality and emergency response.",
          author: "Dr. Suresh Patel",
          role: "Community Leader, Manali"
        }
      ]
    },
    infrastructure: {
      title: 'Modernizing Safety Infrastructure',
      description: 'SafeGuard Tourist drives the development of modern, technology-enabled safety infrastructure that benefits both tourists and local communities.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
      keyMetrics: [
        { label: 'Smart Safety Points', value: '1,250', change: '+89%', icon: 'MapPin' },
        { label: 'Emergency Response Centers', value: '45', change: '+125%', icon: 'Shield' },
        { label: 'Communication Networks', value: '98%', change: '+34%', icon: 'Wifi' },
        { label: 'Technology Upgrades', value: '780', change: '+156%', icon: 'Smartphone' }
      ],
      benefits: [
        {
          title: 'Smart Infrastructure Deployment',
          description: 'Installation of IoT-enabled safety points and monitoring systems',
          impact: '1,250 smart safety points across destinations'
        },
        {
          title: 'Communication Network Enhancement',
          description: 'Improved connectivity for emergency response and tourist communication',
          impact: '98% coverage across monitored areas'
        },
        {
          title: 'Emergency Response Capabilities',
          description: 'Establishment of modern emergency response centers',
          impact: '45 new emergency response centers operational'
        },
        {
          title: 'Technology Integration',
          description: 'Seamless integration with existing infrastructure and systems',
          impact: '780 technology upgrade projects completed'
        }
      ],
      testimonials: [
        {
          quote: "The smart safety infrastructure has transformed our destination\'s emergency response capabilities.",
          author: "Amit Singh",
          role: "District Collector, Shimla"
        },
        {
          quote: "Tourists now have reliable communication and emergency access throughout our region.",
          author: "Dr. Kavita Sharma",
          role: "Tourism Director, Rajasthan"
        }
      ]
    },
    reputation: {
      title: 'Enhancing Global Destination Reputation',
      description: 'SafeGuard Tourist elevates destination reputation through measurable safety improvements, international recognition, and positive tourist experiences.',
      image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop',
      keyMetrics: [
        { label: 'Safety Rating Improvement', value: '+2.3', change: '+34%', icon: 'Star' },
        { label: 'International Recognition', value: '23', change: '+187%', icon: 'Award' },
        { label: 'Media Coverage', value: '450+', change: '+89%', icon: 'Newspaper' },
        { label: 'Repeat Visitors', value: '67%', change: '+41%', icon: 'RotateCcw' }
      ],
      benefits: [
        {
          title: 'International Safety Recognition',
          description: 'Destinations receive international safety certifications and awards',
          impact: '23 international safety and tourism awards received'
        },
        {
          title: 'Media and PR Benefits',
          description: 'Positive media coverage highlighting safety innovations',
          impact: '450+ positive media mentions globally'
        },
        {
          title: 'Tourist Loyalty Building',
          description: 'Enhanced safety creates strong destination loyalty',
          impact: '67% of tourists become repeat visitors'
        },
        {
          title: 'Competitive Advantage',
          description: 'Safety leadership creates sustainable competitive advantage',
          impact: 'Ranked #1 in safety among similar destinations'
        }
      ],
      testimonials: [
        {
          quote: "SafeGuard Tourist helped us achieve UNESCO recognition for our safety and sustainability efforts.",
          author: "Dr. Ravi Menon",
          role: "Tourism Secretary, Kerala"
        },
        {
          quote: "International travel advisories now highlight our destination as a safety benchmark.",
          author: "Sanjay Gupta",
          role: "Tourism Board Chairman, Himachal"
        }
      ]
    }
  };

  const currentImpact = impactData?.[selectedImpact];

  return (
    <div className="bg-card rounded-xl p-8 shadow-elevated">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-3">
          Community Impact & Economic Growth
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover how SafeGuard Tourist creates positive ripple effects throughout local communities, 
          strengthening economies, building social connections, and enhancing destination reputation.
        </p>
      </div>
      {/* Impact Category Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {impactCategories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedImpact(category?.id)}
            className={`p-4 rounded-lg text-center transition-all duration-200 ${
              selectedImpact === category?.id
                ? `${category?.bgColor} ${category?.borderColor} border-2 shadow-government`
                : 'bg-muted hover:bg-muted/80 border-2 border-transparent'
            }`}
          >
            <div className="flex items-center justify-center mb-2">
              <Icon 
                name={category?.icon} 
                size={24} 
                className={selectedImpact === category?.id ? category?.color : 'text-muted-foreground'} 
              />
            </div>
            <div className={`text-sm font-medium ${
              selectedImpact === category?.id ? 'text-foreground' : 'text-muted-foreground'
            }`}>
              {category?.title}
            </div>
          </button>
        ))}
      </div>
      {/* Main Impact Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Overview and Image */}
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-bold text-foreground mb-3">
              {currentImpact?.title}
            </h4>
            <p className="text-muted-foreground leading-relaxed">
              {currentImpact?.description}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-lg">
            <Image
              src={currentImpact?.image}
              alt={currentImpact?.title}
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 gap-4">
            {currentImpact?.keyMetrics?.map((metric, index) => (
              <div key={index} className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-4 border border-primary/10">
                <div className="flex items-center justify-between mb-2">
                  <Icon name={metric?.icon} size={16} className="text-primary" />
                  <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-full">
                    {metric?.change}
                  </span>
                </div>
                <div className="text-lg font-bold text-foreground mb-1">
                  {metric?.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {metric?.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Benefits and Details */}
        <div className="space-y-6">
          {/* Benefits List */}
          <div>
            <h5 className="font-semibold text-foreground mb-4">Key Benefits</h5>
            <div className="space-y-4">
              {currentImpact?.benefits?.map((benefit, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-government border border-border">
                  <h6 className="font-medium text-foreground mb-2">{benefit?.title}</h6>
                  <p className="text-sm text-muted-foreground mb-3">{benefit?.description}</p>
                  <div className="flex items-center space-x-2">
                    <Icon name="TrendingUp" size={14} className="text-success" />
                    <span className="text-xs font-medium text-success">{benefit?.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h5 className="font-semibold text-foreground mb-4">Community Voices</h5>
            <div className="space-y-4">
              {currentImpact?.testimonials?.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-4 border border-primary/20">
                  <div className="flex items-start space-x-3">
                    <Icon name="Quote" size={16} className="text-primary/40 flex-shrink-0 mt-1" />
                    <div>
                      <blockquote className="text-sm text-foreground mb-3 italic">
                        "{testimonial?.quote}"
                      </blockquote>
                      <div className="text-xs">
                        <div className="font-medium text-foreground">{testimonial?.author}</div>
                        <div className="text-muted-foreground">{testimonial?.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Call to Action */}
      <div className="mt-8 bg-gradient-to-r from-success/10 to-primary/10 rounded-lg p-6 border border-success/20 text-center">
        <h5 className="font-semibold text-foreground mb-2">
          Ready to Transform Your Destination?
        </h5>
        <p className="text-sm text-muted-foreground mb-4">
          Join the growing network of destinations creating positive community impact through intelligent safety solutions.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4">
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
            Schedule Impact Assessment
          </button>
          <button className="text-primary hover:text-primary/80 font-medium transition-colors">
            Download Impact Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommunityImpactSection;