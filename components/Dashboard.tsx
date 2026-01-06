
import React from 'react';
import { GeneratedIdea, UserProfile } from '../types';
import { IdeaCard } from './IdeaCard';
import { LayoutGrid, History, Settings, LogOut, Plus } from 'lucide-react';

interface DashboardProps {
  savedIdeas: GeneratedIdea[];
  onNewGeneration: () => void;
  onRemoveIdea: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ savedIdeas, onNewGeneration, onRemoveIdea }) => {
  return (
    <div className="pt-32 px-6 pb-20 max-w-[1400px] mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <button className="w-full flex items-center justify-center gap-3 px-4 py-4 bg-black text-white rounded-xl font-bold hover:bg-[#333] transition-all mb-8 shadow-lg shadow-black/10" onClick={onNewGeneration}>
            <Plus size={20} /> New Generation
          </button>
          
          {[
            { icon: LayoutGrid, label: 'My Ideas', active: true },
            { icon: History, label: 'History', active: false },
            { icon: Settings, label: 'Settings', active: false },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${item.active ? 'bg-[#f4f4f5] text-black' : 'text-gray-500 hover:text-black hover:bg-white'}`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
          
          <div className="pt-8 mt-8 border-t border-[#e7e7e7]">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-medium">
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-8">
          <header className="flex justify-between items-end border-b border-[#e7e7e7] pb-8">
            <div>
              <h1 className="text-4xl font-bold text-black mb-2">Saved Ideas</h1>
              <p className="text-gray-500">Manage and track your validated business opportunities.</p>
            </div>
            <div className="text-sm font-bold text-black bg-[#f4f4f5] px-4 py-2 rounded-full">
              {savedIdeas.length} Saved
            </div>
          </header>

          {savedIdeas.length === 0 ? (
            <div className="bg-[#f9f9f9] rounded-[2rem] border border-[#e7e7e7] p-20 text-center space-y-6">
              <div className="w-24 h-24 bg-white rounded-full shadow-sm border border-[#e7e7e7] flex items-center justify-center mx-auto text-gray-400">
                <LayoutGrid size={40} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-black mb-2">No saved ideas yet</h3>
                <p className="text-gray-500 max-w-xs mx-auto">Generate some ideas and save them to see them appearing here.</p>
              </div>
              <button 
                onClick={onNewGeneration}
                className="bg-black text-white px-8 py-3 rounded-full font-bold inline-flex items-center gap-2 hover:scale-105 transition-all"
              >
                Start Generating
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {savedIdeas.map(idea => (
                <IdeaCard 
                  key={idea.id} 
                  idea={idea} 
                  isSaved={true} 
                  onSave={() => onRemoveIdea(idea.id)} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
