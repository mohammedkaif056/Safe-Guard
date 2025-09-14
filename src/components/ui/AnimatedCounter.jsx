import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedCounter = ({ 
  end, 
  duration = 2, 
  prefix = "", 
  suffix = "", 
  className = "",
  delay = 0,
  start = 0,
  decimals = 0,
  format = "number" // "number", "percentage", "time", "currency"
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const formatValue = (value) => {
    switch (format) {
      case "percentage":
        return `${value.toFixed(decimals)}%`;
      case "time":
        return `${value.toFixed(decimals)}sec`;
      case "currency":
        return `$${value.toLocaleString()}`;
      case "number":
      default:
        return value.toFixed(decimals);
    }
  };

  useEffect(() => {
    if (!isInView) return;

    const timer = setTimeout(() => {
      let startTime = null;
      const startValue = start;
      const endValue = end;

      const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = startValue + (endValue - startValue) * easeOutQuart;
        
        setCount(currentValue);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [isInView, end, duration, delay, start]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.5, delay: delay }}
    >
      {prefix}{formatValue(count)}{suffix}
    </motion.span>
  );
};

export default AnimatedCounter;
