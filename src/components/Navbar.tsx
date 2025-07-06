import React from 'react';
import { Star } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center">
      {/* Left Icon */}
      <div className="flex items-center glass-hover">
        <Star className="w-6 h-6 text-white/80 hover:text-white transition-colors duration-300" />
      </div>
      
      {/* Center Navigation Links */}
      <div className="flex items-center space-x-8">
        <a 
          href="#origins" 
          className="font-manrope font-normal text-sm text-white/80 hover:text-white transition-all duration-300 hover:scale-105 relative group"
        >
          Origins
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
        </a>
        <a 
          href="#records" 
          className="font-manrope font-normal text-sm text-white/80 hover:text-white transition-all duration-300 hover:scale-105 relative group"
        >
          Records
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
        </a>
        <a 
          href="#community" 
          className="font-manrope font-normal text-sm text-white/80 hover:text-white transition-all duration-300 hover:scale-105 relative group"
        >
          Community
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
        </a>
      </div>
      
      {/* Right Language Selector */}
      <div className="glass-primary glass-hover px-4 py-2 rounded-2xl cursor-pointer">
        <span className="font-manrope font-normal text-sm text-white/80">EN ⌄</span>
      </div>
    </nav>
  );
};

export default Navbar;