
import React from 'react';

interface NavbarProps {
  onGoHome: () => void;
  onGoDashboard: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onGoHome, onGoDashboard }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md px-6 py-5 border-b border-[#e7e7e7]">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        <div 
          className="text-2xl font-extrabold tracking-tight text-black cursor-pointer flex items-center gap-1"
          onClick={onGoHome}
        >
          IdeaForge<span className="text-[#f7c030]">.</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-gray-600">
          <button className="hover:text-black transition-colors" onClick={onGoHome}>Home</button>
          <button className="hover:text-black transition-colors">Methodology</button>
          <button className="hover:text-black transition-colors">Case Studies</button>
          <button className="hover:text-black transition-colors" onClick={onGoDashboard}>Dashboard</button>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-semibold text-black hover:opacity-70 transition-opacity">
            Log in
          </button>
          <button className="bg-black text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#f7c030] hover:text-black transition-all">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};
