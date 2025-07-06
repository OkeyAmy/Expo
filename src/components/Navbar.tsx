import React from 'react';
import { Star } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl z-50">
      <div className="flex items-center justify-between px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-glass prismatic-glow">
        {/* Left Icon */}
        <div className="flex items-center glass-hover">
          <Star className="w-6 h-6 text-white/80 hover:text-white transition-colors duration-300" />
        </div>
        
        {/* Center Glass Buttons */}
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 font-manrope text-sm hover:scale-105">
            About
          </button>
          <button className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 font-manrope text-sm hover:scale-105">
            Careers
          </button>
          <button className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 font-manrope text-sm hover:scale-105">
            Team
          </button>
        </div>
        
        {/* Right Side Spacer */}
        <div className="w-6"></div>
      </div>
    </nav>
  );
};

export default Navbar;