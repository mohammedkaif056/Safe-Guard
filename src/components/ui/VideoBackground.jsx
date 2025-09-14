import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const VideoBackground = ({
  videoSrc,
  fallbackImage,
  overlayOpacity = 0.4,
  className = "",
  children,
  lazy = true,
  priority = false,
  ...props
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(!lazy || priority);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || priority) {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.disconnect();
        }
      },
      { 
        rootMargin: '50px',
        threshold: 0.1 
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [lazy, priority]);

  const handleVideoLoad = useCallback(() => {
    setVideoLoaded(true);
  }, []);

  const handleVideoError = useCallback(() => {
    setVideoError(true);
    setVideoLoaded(false);
  }, []);

  const handleVideoCanPlay = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handle autoplay restrictions
        console.log('Autoplay prevented, video will play on user interaction');
      });
    }
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      {...props}
    >
      {/* Background Video */}
      {isIntersecting && !videoError && videoSrc && (
        <motion.div
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: videoLoaded ? 1 : 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover gpu-accelerated"
            autoPlay
            muted
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            onLoadedData={handleVideoLoad}
            onCanPlay={handleVideoCanPlay}
            onError={handleVideoError}
            poster={fallbackImage}
            style={{
              transform: 'scale(1.1)', // Slight zoom to prevent letterboxing
              filter: 'brightness(0.8) contrast(1.1)', // Enhance video quality
            }}
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      )}

      {/* Fallback Background Image */}
      {(videoError || !videoSrc) && fallbackImage && (
        <motion.div
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${fallbackImage}')`,
            backgroundAttachment: 'fixed',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
      )}

      {/* Dark Overlay */}
      <motion.div 
        className="absolute inset-0"
        style={{ 
          background: `rgba(0, 0, 0, ${overlayOpacity})`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      />
      
      {/* Gradient Overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default VideoBackground;
