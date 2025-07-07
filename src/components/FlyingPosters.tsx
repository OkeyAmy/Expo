import React from 'react';
import { motion } from 'framer-motion';

interface FlyingPostersProps {
  children: React.ReactNode;
  isActive: boolean;
  onComplete?: () => void;
}

const FlyingPosters: React.FC<FlyingPostersProps> = ({ children, isActive, onComplete }) => {
  return (
    <motion.div
      className="absolute inset-0 w-full h-full"
      initial={{ scale: 1, rotateY: 0, rotateX: 0, z: 0 }}
      animate={isActive ? {
        scale: 0.8,
        rotateY: -15,
        rotateX: 5,
        z: -200,
        x: "40%",
        y: "-20%",
        opacity: 0
      } : {
        scale: 1,
        rotateY: 0,
        rotateX: 0,
        z: 0,
        x: "0%",
        y: "0%",
        opacity: 1
      }}
      transition={{
        duration: 2.5,
        ease: [0.22, 1, 0.36, 1],
        opacity: { duration: 1.5, delay: 1 }
      }}
      style={{ 
        perspective: '1000px',
        transformStyle: 'preserve-3d'
      }}
      onAnimationComplete={() => {
        if (isActive && onComplete) {
          onComplete();
        }
      }}
    >
      {children}
    </motion.div>
  );
};

export default FlyingPosters;