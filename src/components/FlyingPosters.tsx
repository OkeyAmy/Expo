import React, { useState, useEffect } from 'react';

interface FlyingPostersProps {
  children: React.ReactNode;
  isActive: boolean;
  onComplete?: () => void;
}

const FlyingPosters: React.FC<FlyingPostersProps> = ({ children, isActive, onComplete }) => {
  const [isFlying, setIsFlying] = useState(false);

  useEffect(() => {
    if (isActive) {
      setIsFlying(true);
      // Complete the animation after the transition duration
      const timer = setTimeout(() => {
        onComplete?.();
      }, 1000); // Duration of the flying animation
      
      return () => clearTimeout(timer);
    }
  }, [isActive, onComplete]);

  return (
    <div className="absolute inset-0 w-full h-full">
      <div
        className={`
          absolute inset-0 w-full h-full
          transition-all duration-1200 ease-in-out
          ${isFlying 
            ? 'transform scale-75 rotate-12 translate-x-full translate-y-[-30%] opacity-0' 
            : 'transform scale-100 rotate-0 translate-x-0 translate-y-0 opacity-100'
          }
        `}
        style={{
          transformOrigin: 'center center',
          perspective: '1000px',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default FlyingPosters; 
