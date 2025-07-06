import React, { useState, useEffect } from 'react';

interface RotatingTextProps {
  phrases: string[];
  rotationInterval?: number;
  className?: string;
}

const RotatingText: React.FC<RotatingTextProps> = ({ 
  phrases, 
  rotationInterval = 3000,
  className = ""
}) => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isTyping) {
      if (charIndex < currentPhrase.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        }, 120); // Typing speed - slower for intentional feel
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, wait then start erasing
        const timeout = setTimeout(() => {
          setIsTyping(false);
        }, rotationInterval);
        return () => clearTimeout(timeout);
      }
    } else {
      if (charIndex > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        }, 30); // Erasing speed
        return () => clearTimeout(timeout);
      } else {
        // Finished erasing, move to next phrase
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        setIsTyping(true);
      }
    }
  }, [charIndex, isTyping, currentPhraseIndex, phrases, rotationInterval]);

  return (
    <span className={`inline-block relative ${className}`}>
      <span className="inline-block min-w-[1ch]">
        {displayText}
        <span className="golden-flame-cursor ml-1">|</span>
      </span>
    </span>
  );
};

export default RotatingText;