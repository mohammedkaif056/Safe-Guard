import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const OptimizedVideoBackground = ({
  videoSrc,
  fallbackImage,
  overlayOpacity = 0.4,
  className = "",
  children,
  lazy = true,
  priority = false,
  quality = "auto", // "auto", "high", "medium", "low"
  ...props
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(!lazy || priority);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!lazy || priority) return;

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
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Handle autoplay restrictions
          console.log('Autoplay prevented, video will play on user interaction');
        });
    }
  }, []);

  const handleVideoPlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const handleVideoPause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Get video quality based on device capabilities
  const getVideoQuality = useCallback(() => {
    if (quality === "auto") {
      // Auto-detect based on connection and device
      const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const isSlowConnection = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
      const isMobile = window.innerWidth < 768;
      
      if (isSlowConnection || isMobile) return "low";
      return "high";
    }
    return quality;
  }, [quality]);

  const videoQuality = getVideoQuality();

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
            className="absolute inset-0 w-full h-full object-cover gpu-accelerated will-change-transform"
            autoPlay
            muted
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            onLoadedData={handleVideoLoad}
            onCanPlay={handleVideoCanPlay}
            onPlay={handleVideoPlay}
            onPause={handleVideoPause}
            onError={handleVideoError}
            poster={fallbackImage}
            style={{
              transform: 'scale(1.1)',
              filter: videoQuality === 'low' ? 'brightness(0.9) contrast(1.0)' : 'brightness(0.8) contrast(1.1)',
            }}
          >
            {/* Multiple quality sources */}
            {videoQuality === 'high' && (
              <>
                <source src={videoSrc} type="video/mp4" />
                <source src={videoSrc.replace('.mp4', '.webm')} type="video/webm" />
              </>
            )}
            {videoQuality === 'medium' && (
              <>
                <source src={videoSrc.replace('.mp4', '_medium.mp4')} type="video/mp4" />
                <source src={videoSrc.replace('.mp4', '_medium.webm')} type="video/webm" />
              </>
            )}
            {videoQuality === 'low' && (
              <>
                <source src={videoSrc.replace('.mp4', '_low.mp4')} type="video/mp4" />
                <source src={videoSrc.replace('.mp4', '_low.webm')} type="video/webm" />
              </>
            )}
            {/* Fallback to original if quality variants don't exist */}
            <source src={videoSrc} type="video/mp4" />
            <source src={videoSrc.replace('.mp4', '.webm')} type="video/webm" />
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

      {/* Loading Indicator */}
      {!videoLoaded && !videoError && (
        <motion.div 
          className="absolute inset-0 flex items-center justify-center bg-muted"
          initial={{ opacity: 1 }}
          animate={{ opacity: videoLoaded ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center space-x-2 text-muted-foreground">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm">Loading video...</span>
          </div>
        </motion.div>
      )}

      {/* Content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default OptimizedVideoBackground;
