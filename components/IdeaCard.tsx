
import React from 'react';
import { GeneratedIdea } from '../types';
import { Target, TrendingUp, DollarSign, ListChecks, MapPin, ExternalLink, Bookmark } from 'lucide-react';

interface IdeaCardProps {
  idea: GeneratedIdea;
  onSave?: (idea: GeneratedIdea) => void;
  isSaved?: boolean;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onSave, isSaved }) => {
  return (
    <div className="bg-white rounded-[2rem] border border-[#e7e7e7] p-8 flex flex-col h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-start mb-6 border-b border-[#f4f4f5] pb-6">
        <div>
          <h3 className="text-2xl font-bold text-black mb-2 leading-tight">{idea.name}</h3>
          <p className="text-gray-500 font-medium text-sm">{idea.oneLiner}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Confidence</div>
            <div className="text-2xl font-black text-[#f7c030]">{idea.confidenceScore}%</div>
          </div>
          {onSave && (
            <button 
              onClick={() => onSave(idea)}
              className={`p-3 rounded-xl border transition-all ${isSaved ? 'bg-black border-black text-white' : 'bg-[#f4f4f5] border-[#f4f4f5] hover:bg-[#e7e7e7] text-gray-500'}`}
            >
              <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6 flex-1">
        <div>
          <h4 className="text-xs font-bold text-black uppercase mb-3 flex items-center gap-2 tracking-widest">
            <Target size={14} className="text-[#f7c030]" /> The Problem
          </h4>
          <p className="text-sm text-gray-600 leading-relaxed font-medium">{idea.problemStatement}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-5 bg-[#f4f4f5] rounded-2xl">
            <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
              <TrendingUp size={12} /> Opportunity
            </h4>
            <p className="text-xs text-black font-semibold">{idea.marketOpportunity}</p>
          </div>
          <div className="p-5 bg-[#f4f4f5] rounded-2xl">
            <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
              <DollarSign size={12} /> Revenue
            </h4>
            <p className="text-xs text-black font-semibold">{idea.revenueModel}</p>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-black uppercase mb-3 flex items-center gap-2 tracking-widest">
            <ListChecks size={14} className="text-[#f7c030]" /> 30-Day Plan
          </h4>
          <ul className="space-y-3">
            {idea.actionPlan.map((step, i) => (
              <li key={i} className="flex gap-4 text-sm text-gray-600">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">{i + 1}</span>
                <span className="mt-0.5">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6 border-t border-[#f4f4f5]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#fffbeb] flex items-center justify-center text-[#f7c030]">
              <MapPin size={16} />
            </div>
            <p className="text-xs text-gray-500 italic">"{idea.whyItFits}"</p>
          </div>
        </div>
      </div>
      
      <button className="mt-8 w-full bg-black text-white hover:bg-[#333] py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all">
        Deep Dive Analysis <ExternalLink size={14} />
      </button>
    </div>
  );
};
