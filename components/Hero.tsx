
import React from 'react';
import { ArrowRight, Search, TrendingUp, Zap, Target } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative pt-32 pb-20 px-6 max-w-[1400px] mx-auto">
      {/* Main Heading Section */}
      <div className="mb-16 max-w-4xl">
        <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-black mb-6 leading-[0.95]">
          Business ideas <br />
          <span className="text-gray-400">personalized to you</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-xl font-medium">
          Customized market intelligence starts here. We synthesize your skills with real-time data to find your edge.
        </p>
      </div>

      {/* Grid of Cards (Hims Style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Main CTA equivalent */}
        <div 
          onClick={onStart}
          className="premium-card cursor-pointer group relative bg-[#f4f4f5] rounded-[2rem] p-8 min-h-[300px] flex flex-col justify-between overflow-hidden"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-black leading-tight">Find my <br/>niche</h3>
            <span className="bg-[#f7c030] text-black text-[10px] font-bold uppercase px-2 py-1 rounded-full">Popular</span>
          </div>
          <div className="flex justify-center py-6">
             <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Search size={40} className="text-black" />
             </div>
          </div>
          <div className="flex items-center text-sm font-bold text-black group-hover:gap-2 transition-all">
            Start Assessment <ArrowRight size={16} className="ml-1" />
          </div>
        </div>

        {/* Card 2 */}
        <div className="premium-card group relative bg-[#f4f4f5] rounded-[2rem] p-8 min-h-[300px] flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-black leading-tight">Validate <br/>markets</h3>
            <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex justify-center py-6">
             <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <TrendingUp size={40} className="text-black" />
             </div>
          </div>
          <div className="h-6"></div> {/* Spacer to match layout */}
        </div>

        {/* Card 3 */}
        <div className="premium-card group relative bg-[#f4f4f5] rounded-[2rem] p-8 min-h-[300px] flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-black leading-tight">Analyze <br/>trends</h3>
            <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex justify-center py-6">
             <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Zap size={40} className="text-black" />
             </div>
          </div>
          <div className="h-6"></div>
        </div>

        {/* Card 4 */}
        <div className="premium-card group relative bg-[#f4f4f5] rounded-[2rem] p-8 min-h-[300px] flex flex-col justify-between overflow-hidden">
          <div className="flex justify-between items-start">
            <h3 className="text-2xl font-bold text-black leading-tight">Build <br/>roadmap</h3>
            <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
           <div className="flex justify-center py-6">
             <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Target size={40} className="text-black" />
             </div>
          </div>
          <div className="h-6"></div>
        </div>

      </div>

      {/* Secondary Section */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="premium-card bg-[#f4f4f5] rounded-[2rem] p-8 flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-6">
                <h3 className="text-xl font-bold text-black">Browse all industries</h3>
            </div>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
         </div>
         <div className="premium-card bg-[#fffbeb] rounded-[2rem] p-8 flex items-center justify-between group cursor-pointer border border-[#f7c030]/20">
            <div className="flex items-center gap-6">
                <h3 className="text-xl font-bold text-black">See real success stories</h3>
            </div>
            <div className="bg-[#f7c030] p-2 rounded-full">
                <ArrowRight size={20} className="text-black" />
            </div>
         </div>
      </div>

      {/* Trust Section */}
      <div className="mt-24 text-center bg-[#000000] text-white rounded-[2rem] p-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6">Get your edge back with IdeaForge.</h2>
          <p className="text-gray-400 mb-0">Powered by Gemini 1.5 Pro Models</p>
      </div>

    </div>
  );
};
