import React from 'react';
import { Star } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl z-50">
      <div className="flex items-center justify-between px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-glass">
        {/* Left Icon */}
        <div className="flex items-center glass-hover">
          <Star className="w-6 h-6 text-white/80 hover:text-white transition-colors duration-300" />
        </div>
        
        {/* Center Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          <a 
            href="#origins" 
            className="font-manrope font-normal text-sm text-white/80 hover:text-white transition-all duration-300 hover:scale-105 relative group"
          >
            Origins
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-golden-fire-start group-hover:w-full transition-all duration-300"></span>
          </a>
          <a 
            href="#records" 
            className="font-manrope font-normal text-sm text-white/80 hover:text-white transition-all duration-300 hover:scale-105 relative group"
          >
            Records
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-golden-fire-start group-hover:w-full transition-all duration-300"></span>
          </a>
          <a 
            href="#community" 
            className="font-manrope font-normal text-sm text-white/80 hover:text-white transition-all duration-300 hover:scale-105 relative group"
          >
            Community
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-golden-fire-start group-hover:w-full transition-all duration-300"></span>
          </a>
        </div>
        
        {/* Right Side Controls */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:block glass-primary glass-hover px-4 py-2 rounded-full cursor-pointer">
            <span className="font-manrope font-normal text-sm text-white/80">EN ⌄</span>
          </div>
          <button className="lg:hidden p-2 rounded-full hover:bg-white/20 transition-colors">
            <Star className="w-5 h-5 text-white/80" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;