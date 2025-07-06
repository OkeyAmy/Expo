import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import RotatingText from './RotatingText';

const Hero: React.FC = () => {
  const [showMainContent, setShowMainContent] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Controversial phrases for rotating text
  const controversialPhrases = [
    "Snitches On Exams",
    "Mocks Your Lecturer",
    "Cheats With Class",
    "Graduates The Lazy",
    "Bribes The Algorithm",
    "Shames First Class",
    "Exposes Your Notes",
    "Crashes The Faculty",
    "Leads Cheaters Club",
    "Burns Exam Ethics"
  ];

  const videos = [
    "https://res.cloudinary.com/dcpqpjhuv/video/upload/v1751752275/ez6tjn3h64eumz82bnhf.mp4",
    "https://res.cloudinary.com/dcpqpjhuv/video/upload/v1751804858/ts8xprzw1g7gzlebizoj.mp4"
  ];

  useEffect(() => {
    // After 8 seconds, move to next video in stack
    const timer1 = setTimeout(() => {
      setCurrentVideoIndex(1);
    }, 8000);

    // Then fade in the main content
    const timer2 = setTimeout(() => {
      setShowMainContent(true);
    }, 9500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-screen overflow-hidden bg-black">
      {/* Video Stack */}
      <div className="absolute inset-0" style={{ perspective: 1000 }}>
        <AnimatePresence mode="popLayout">
          {videos.map((videoSrc, index) => (
            <motion.div
              key={index}
              className="absolute inset-0"
              initial={false}
              animate={{
                rotateZ: index <= currentVideoIndex ? (videos.length - index - 1) * 3 : 0,
                scale: index <= currentVideoIndex ? 1 + (index * 0.05) - (videos.length * 0.05) : 1,
                transformOrigin: "50% 50%",
                zIndex: videos.length - index,
              }}
              exit={{
                rotateZ: 15,
                scale: 0.8,
                x: 300,
                y: -200,
                opacity: 0,
                transition: { duration: 0.8, ease: "easeInOut" }
              }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 25,
                duration: 0.6
              }}
              style={{
                zIndex: index === currentVideoIndex ? 2 : 1
              }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Gradient Overlay for better text readability */}
      <div 
        className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/30"
        style={{ zIndex: 3 }}
      ></div>

      {/* Main UI Content - fades in after video transition */}
      <div 
        className={`relative z-10 min-h-screen transition-all duration-1000 ${
          showMainContent 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}
        style={{ zIndex: 10 }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Main Content Container */}
        <div className="flex min-h-screen">
          {/* Left Side - Main Text Content */}
          <div className="flex-1 flex items-center">
            <div className="max-w-2xl px-8 pt-20">
              {/* Main Title with Rotating Text */}
              <h1 className="font-libre-caslon text-6xl font-light tracking-tight leading-[1.1] text-white mb-6">
                <span>EXPO:&nbsp;</span>
                <RotatingText 
                  phrases={controversialPhrases}
                  rotationInterval={3500}
                  className="text-golden-fire"
                />
              </h1>

              {/* Subtitle */}
              <p className="font-manrope text-base font-normal text-white/80 mb-8 max-w-lg leading-relaxed">
                With Expo, First Class is just branding. A title for those who still read. Real brilliance doesn't study. It automates the outcome.
              </p>

              {/* CTA Button */}
              <button className="glass-button prismatic-glow hover:scale-105 transition-all duration-300">
                Walk With Us →
              </button>
            </div>
          </div>

          {/* Right Side - Decorative Elements */}
          <div className="flex-shrink-0 flex flex-col justify-center items-end p-8 min-h-screen">
            {/* Vertical Label - Centered */}
            <div 
              className="text-sm uppercase tracking-widest text-white/60 font-manrope"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              SUBMIT WITHOUT READING ANYTHING 
            </div>
            
            {/* Copyright - Bottom positioned */}
            <div className="absolute bottom-8 right-8 text-xs text-white/60 font-manrope">
              ©Expo
            </div>
          </div>
        </div>

        {/* Footer Label */}
        <div className="absolute bottom-8 left-8 text-xs text-white/50 font-manrope">
          ✦ Created by Okey Amy
        </div>
      </div>
    </div>
  );
};

export default Hero;
