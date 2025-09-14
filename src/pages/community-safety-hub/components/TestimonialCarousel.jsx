import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      country: "United Kingdom",
      tripType: "Solo Traveler",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `SafeGuard Tourist gave me the confidence to explore India independently. The real-time safety alerts helped me avoid crowded areas during festivals, and the multilingual emergency support was reassuring throughout my journey.`,
      location: "Rajasthan & Kerala",
      duration: "3 weeks",
      safetyEvents: "2 weather alerts, 1 crowd notification"
    },
    {
      id: 2,
      name: "Marcus Weber",
      country: "Germany",
      tripType: "Business Traveler",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `As a frequent business traveler, SafeGuard Tourist's embassy integration feature was invaluable. When I had a medical emergency in Mumbai, the system automatically notified the German consulate and coordinated my care seamlessly.`,
      location: "Mumbai & Delhi",
      duration: "2 weeks",
      safetyEvents: "1 medical emergency response"
    },
    {
      id: 3,
      name: "The Johnson Family",
      country: "Australia",
      tripType: "Family Vacation",
      avatar: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `Traveling with teenagers in India was stress-free thanks to SafeGuard Tourist. The geo-fencing alerts kept us informed when the kids wandered too far, and the family safety dashboard gave us peace of mind throughout our adventure.`,
      location: "Golden Triangle",
      duration: "10 days",
      safetyEvents: "5 geo-fence notifications, 3 safety tips"
    },
    {
      id: 4,
      name: "Yuki Tanaka",
      country: "Japan",
      tripType: "Cultural Explorer",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `The cultural sensitivity features in SafeGuard Tourist helped me navigate local customs respectfully. The app's suggestions for appropriate behavior at religious sites and festivals enhanced my cultural experience significantly.`,
      location: "Varanasi & Rishikesh",
      duration: "2 weeks",
      safetyEvents: "8 cultural guidance alerts"
    },
    {
      id: 5,
      name: "David & Emma Thompson",
      country: "Canada",
      tripType: "Adventure Couple",
      avatar: "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `Our trekking adventure in Himachal Pradesh was made safer with real-time weather monitoring and altitude health tracking. The emergency beacon feature gave us confidence to explore remote mountain trails.`,
      location: "Himachal Pradesh",
      duration: "12 days",
      safetyEvents: "4 weather alerts, 2 altitude warnings"
    },
    {
      id: 6,
      name: "Isabella Rodriguez",
      country: "Spain",
      tripType: "Digital Nomad",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote: `Working remotely while traveling through India, SafeGuard Tourist's safety network gave me the security to focus on my work. The co-working space safety ratings and neighborhood security insights were incredibly helpful.`,
      location: "Goa & Bangalore",
      duration: "6 weeks",
      safetyEvents: "12 area safety updates"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentTestimonial = testimonials?.[currentIndex];

  return (
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-3">
          Traveler Success Stories
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Real experiences from international tourists who explored India with confidence, 
          knowing SafeGuard Tourist was watching over their journey.
        </p>
      </div>
      <div className="relative max-w-4xl mx-auto">
        {/* Main Testimonial Card */}
        <div className="bg-white rounded-xl p-8 shadow-elevated">
          <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
            {/* Avatar and Basic Info */}
            <div className="flex-shrink-0 text-center lg:text-left">
              <div className="relative inline-block">
                <Image
                  src={currentTestimonial?.avatar}
                  alt={currentTestimonial?.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
                />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-success rounded-full flex items-center justify-center border-2 border-white">
                  <Icon name="CheckCircle" size={16} color="white" />
                </div>
              </div>
              <div className="mt-4">
                <h4 className="font-bold text-foreground">{currentTestimonial?.name}</h4>
                <p className="text-sm text-muted-foreground">{currentTestimonial?.country}</p>
                <span className="inline-block mt-1 px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full">
                  {currentTestimonial?.tripType}
                </span>
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="flex-1">
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(currentTestimonial?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={16} className="text-yellow-400 fill-current" />
                ))}
                <span className="ml-2 text-sm text-muted-foreground">
                  {currentTestimonial?.rating}/5 Safety Experience
                </span>
              </div>

              {/* Quote */}
              <blockquote className="text-foreground text-lg leading-relaxed mb-6 relative">
                <Icon name="Quote" size={24} className="text-primary/20 absolute -top-2 -left-2" />
                <p className="pl-6">{currentTestimonial?.quote}</p>
              </blockquote>

              {/* Trip Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} className="text-primary" />
                  <div>
                    <div className="font-medium text-foreground">Location</div>
                    <div className="text-muted-foreground">{currentTestimonial?.location}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} className="text-secondary" />
                  <div>
                    <div className="font-medium text-foreground">Duration</div>
                    <div className="text-muted-foreground">{currentTestimonial?.duration}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-success" />
                  <div>
                    <div className="font-medium text-foreground">Safety Events</div>
                    <div className="text-muted-foreground">{currentTestimonial?.safetyEvents}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={prevSlide}
            className="p-3 bg-white rounded-full shadow-government hover:shadow-elevated transition-all duration-200 group"
          >
            <Icon name="ChevronLeft" size={20} className="text-muted-foreground group-hover:text-primary" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center space-x-2">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex
                    ? 'bg-primary scale-125' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-3 bg-white rounded-full shadow-government hover:shadow-elevated transition-all duration-200 group"
          >
            <Icon name="ChevronRight" size={20} className="text-muted-foreground group-hover:text-primary" />
          </button>
        </div>

        {/* Auto-play Indicator */}
        <div className="flex items-center justify-center mt-4 space-x-2">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon name={isAutoPlaying ? "Pause" : "Play"} size={14} />
            <span>{isAutoPlaying ? 'Auto-playing' : 'Paused'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;