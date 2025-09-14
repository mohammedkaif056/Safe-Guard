import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      country: "United Kingdom",
      type: "Solo Female Traveler",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `The panic button gave me confidence to explore Rajasthan's remote areas alone. When I got lost in Jodhpur's old city, the AI assistant helped me in perfect English and even connected me with local police who spoke my language.`,
      location: "Jodhpur, Rajasthan",
      scenario: "Solo desert exploration",
      highlight: "AI multilingual support"
    },
    {
      id: 2,
      name: "The Martinez Family",
      country: "Spain",
      type: "Family Group",
      avatar: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `Our kids loved the automatic check-ins during our Kerala backwater tour. When our youngest had an allergic reaction, the emergency feature instantly shared his medical profile with the nearest hospital. Saved precious time!`,
      location: "Alleppey, Kerala",
      scenario: "Family medical emergency",
      highlight: "Medical profile sharing"
    },
    {
      id: 3,
      name: "Alex Chen",
      country: "Singapore",
      type: "Adventure Tourist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `During my Himalayan trek, the offline emergency mode was a lifesaver. No network for 3 days, but when I injured my ankle, the app stored my location and sent alerts the moment I got signal. Rescue team found me within hours.`,
      location: "Manali, Himachal Pradesh",
      scenario: "Mountain rescue",
      highlight: "Offline emergency mode"
    },
    {
      id: 4,
      name: "Emma Thompson",
      country: "Australia",
      type: "Business Traveler",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `The geo-fencing alerts kept me informed about safe areas during my Mumbai business trip. When political protests started near my hotel, I received instant notifications with alternative routes to the airport. Professional and reliable.`,
      location: "Mumbai, Maharashtra",
      scenario: "Political unrest navigation",
      highlight: "Real-time safety alerts"
    },
    {
      id: 5,
      name: "Pierre Dubois",
      country: "France",
      type: "Cultural Explorer",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `The cultural safety tips were incredibly helpful in Varanasi. The app warned me about festival crowds and suggested safer viewing spots. The blockchain identity feature helped me get quick assistance at the French consulate when I lost my passport.`,
      location: "Varanasi, Uttar Pradesh",
      scenario: "Document loss assistance",
      highlight: "Blockchain identity verification"
    },
    {
      id: 6,
      name: "Yuki Tanaka",
      country: "Japan",
      type: "Photography Enthusiast",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: `While photographing sunrise at Hampi ruins, I accidentally wandered into a restricted area. The geo-fence alert immediately notified me and guided me back to safe zones. The family sharing feature kept my parents updated throughout my solo trip.`,
      location: "Hampi, Karnataka",
      scenario: "Restricted area navigation",
      highlight: "Family peace of mind"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials?.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials?.length - 1 : currentIndex - 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials?.length - 1 ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentTestimonial = testimonials?.[currentIndex];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Real Tourist Experiences
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover how SafeGuard Tourist has helped travelers from around the world stay safe during their Indian adventures
        </p>
      </div>
      <div className="relative max-w-4xl mx-auto">
        {/* Main Testimonial Card */}
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
          <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
            {/* User Info */}
            <div className="flex-shrink-0 text-center lg:text-left">
              <div className="relative inline-block">
                <Image
                  src={currentTestimonial?.avatar}
                  alt={currentTestimonial?.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-lg">{
                    currentTestimonial?.country === 'United Kingdom' ? '🇬🇧' :
                    currentTestimonial?.country === 'Spain' ? '🇪🇸' :
                    currentTestimonial?.country === 'Singapore' ? '🇸🇬' :
                    currentTestimonial?.country === 'Australia' ? '🇦🇺' :
                    currentTestimonial?.country === 'France' ? '🇫🇷' : '🇯🇵'
                  }</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mt-3">
                {currentTestimonial?.name}
              </h3>
              <p className="text-sm text-gray-600">{currentTestimonial?.country}</p>
              <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium mt-2">
                {currentTestimonial?.type}
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="flex-1">
              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(currentTestimonial?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={16} color="#F59E0B" className="fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                "{currentTestimonial?.text}"
              </blockquote>

              {/* Scenario Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} color="#059669" />
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm font-medium text-gray-900">{currentTestimonial?.location}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="AlertTriangle" size={16} color="#EA580C" />
                  <div>
                    <p className="text-xs text-gray-500">Scenario</p>
                    <p className="text-sm font-medium text-gray-900">{currentTestimonial?.scenario}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} color="#1E40AF" />
                  <div>
                    <p className="text-xs text-gray-500">Key Feature</p>
                    <p className="text-sm font-medium text-gray-900">{currentTestimonial?.highlight}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={goToPrevious}
            className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow border border-gray-200"
          >
            <Icon name="ChevronLeft" size={20} color="#374151" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center space-x-2">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex 
                    ? 'bg-blue-600 scale-110' :'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow border border-gray-200"
          >
            <Icon name="ChevronRight" size={20} color="#374151" />
          </button>
        </div>

        {/* Auto-play Indicator */}
        <div className="flex items-center justify-center mt-4 space-x-2">
          <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
          <span className="text-xs text-gray-500">
            {isAutoPlaying ? 'Auto-playing' : 'Paused'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;