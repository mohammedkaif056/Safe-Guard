import React, { useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform, useSpring } from 'framer-motion';

const ScrollReveal = ({ 
  children, 
  className = "", 
  direction = "up",
  distance = 50,
  duration = 0.6,
  delay = 0,
  stagger = 0.1,
  threshold = 0.1,
  once = true,
  ...props 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once, 
    margin: "-100px",
    amount: threshold 
  });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Smooth spring animations
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [distance, -distance]), {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const opacity = useSpring(useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]), {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scale = useSpring(useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]), {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const getTransform = () => {
    switch (direction) {
      case "up":
        return { y: isInView ? 0 : distance, opacity: isInView ? 1 : 0 };
      case "down":
        return { y: isInView ? 0 : -distance, opacity: isInView ? 1 : 0 };
      case "left":
        return { x: isInView ? 0 : distance, opacity: isInView ? 1 : 0 };
      case "right":
        return { x: isInView ? 0 : -distance, opacity: isInView ? 1 : 0 };
      case "scale":
        return { scale: isInView ? 1 : 0.8, opacity: isInView ? 1 : 0 };
      case "fade":
        return { opacity: isInView ? 1 : 0 };
      default:
        return { y: isInView ? 0 : distance, opacity: isInView ? 1 : 0 };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration,
        delay,
        staggerChildren: stagger,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const itemVariants = {
    hidden: getTransform(),
    visible: {
      ...getTransform(),
      transition: {
        duration,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{
        y: direction === "up" || direction === "down" ? y : undefined,
        x: direction === "left" || direction === "right" ? y : undefined,
        scale: direction === "scale" ? scale : undefined,
        opacity: direction === "fade" ? opacity : undefined,
      }}
      {...props}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div key={index} variants={itemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ScrollReveal;
