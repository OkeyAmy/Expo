import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import RotatingText from './RotatingText';
import FlyingPosters from './FlyingPosters';

const Hero: React.FC = () => {
  const [showMainContent, setShowMainContent] = useState(false);
  const [showVideo2, setShowVideo2] = useState(false);
  const [startFlyingEffect, setStartFlyingEffect] = useState(false);

  // Controversial phrases for rotating text
  const controversialPhrases = [
    "Snitches On Exams",
    "Mocks Your Lecturer",
    "Shames First Class",
    "Cheats With Class",
    "Graduates The Lazy",
    "Bribes The Algorithm",
    "Exposes Your Notes",
    "Crashes The Faculty",
    "Leads Cheaters Club",
    "Burns Exam Ethics"
  ];

  useEffect(() => {
    // After 6.5 seconds, start the flying poster effect
    const timer1 = setTimeout(() => {
      setStartFlyingEffect(true);
    }, 6500);

    // Show video 2 after 7 seconds
    const timer2 = setTimeout(() => {
      setShowVideo2(true);
    }, 7000);

    // Then fade in the main content
    const timer3 = setTimeout(() => {
      setShowMainContent(true);
    }, 7500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-screen overflow-hidden bg-black">
      {/* Video 1 - Introductory with Flying Poster Effect */}
      <FlyingPosters 
        isActive={startFlyingEffect}
        onComplete={() => {
          // Optional: Handle completion of flying animation
        }}
      >
        <video
          autoPlay
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 1 }}
        >
          <source 
            src="https://res.cloudinary.com/dcpqpjhuv/video/upload/v1751888814/ez6tjn3h64eumz82bnhf.mp4" 
            type="video/mp4" 
          />
        </video>
      </FlyingPosters>

      {/* Video 2 - Interactive Background (fades in after 5 seconds) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ${
          showVideo2 ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ zIndex: 2 }}
      >
        <source 
          src="https://res.cloudinary.com/dcpqpjhuv/video/upload/v1751804858/ts8xprzw1g7gzlebizoj.mp4" 
          type="video/mp4" 
        />
      </video>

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
