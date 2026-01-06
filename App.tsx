
import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OnboardingForm } from './components/OnboardingForm';
import { IdeaCard } from './components/IdeaCard';
import { Dashboard } from './components/Dashboard';
import { AppState, UserProfile, GeneratedIdea } from './types';
import { generateBusinessIdeas } from './services/geminiService';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<AppState>(AppState.LANDING);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [ideas, setIdeas] = useState<GeneratedIdea[]>([]);
  const [savedIdeas, setSavedIdeas] = useState<GeneratedIdea[]>([]);
  const [loading, setLoading] = useState(false);

  // Persistence logic
  useEffect(() => {
    const stored = localStorage.getItem('ideaforge_saved');
    if (stored) {
      try {
        setSavedIdeas(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to load saved ideas", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ideaforge_saved', JSON.stringify(savedIdeas));
  }, [savedIdeas]);

  const handleStartOnboarding = () => setState(AppState.ONBOARDING);
  
  const handleOnboardingSubmit = async (p: UserProfile) => {
    setProfile(p);
    setLoading(true);
    setState(AppState.GENERATING);
    
    try {
      const generated = await generateBusinessIdeas(p);
      setIdeas(generated);
      setState(AppState.RESULTS);
    } catch (error) {
      console.error("Error generating ideas:", error);
      alert("Something went wrong while generating ideas. Please try again.");
      setState(AppState.ONBOARDING);
    } finally {
      setLoading(false);
    }
  };

  const toggleSaveIdea = (idea: GeneratedIdea) => {
    setSavedIdeas(prev => {
      const exists = prev.find(i => i.id === idea.id);
      if (exists) {
        return prev.filter(i => i.id !== idea.id);
      }
      return [...prev, idea];
    });
  };

  const removeSavedIdea = (id: string) => {
    setSavedIdeas(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="min-h-screen text-black bg-white relative font-sans">
      <Navbar 
        onGoHome={() => setState(AppState.LANDING)} 
        onGoDashboard={() => setState(AppState.DASHBOARD)} 
      />

      <main>
        {state === AppState.LANDING && (
          <Hero onStart={handleStartOnboarding} />
        )}

        {state === AppState.ONBOARDING && (
          <OnboardingForm onSubmit={handleOnboardingSubmit} />
        )}

        {state === AppState.GENERATING && (
          <div className="flex flex-col items-center justify-center min-h-screen pt-20 text-center px-6">
            <div className="relative mb-12">
              <div className="absolute inset-0 bg-[#f7c030] blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-black rounded-2xl p-6">
                 <Loader2 className="animate-spin text-white" size={48} />
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-6 text-black tracking-tight">Processing Market Data</h2>
            <div className="max-w-md text-gray-500 space-y-4 font-medium text-lg">
              <p className="animate-pulse">Synthesizing {profile?.industry} trends...</p>
              <p className="animate-pulse delay-700">Validating against {profile?.skills[0]} expertise...</p>
              <p className="animate-pulse delay-1000">Calculating revenue models...</p>
            </div>
          </div>
        )}

        {state === AppState.RESULTS && (
          <div className="pt-32 px-6 pb-20 max-w-[1400px] mx-auto space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div>
                <h1 className="text-5xl font-bold mb-4 text-black tracking-tight">Your Strategic Roadmap</h1>
                <p className="text-xl text-gray-600 max-w-2xl">
                  We've identified {ideas.length} high-potential opportunities optimized for your specific risk profile and capital.
                </p>
              </div>
              <button 
                onClick={() => setState(AppState.DASHBOARD)}
                className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#333] transition-all"
              >
                Go to Dashboard <ArrowRight size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ideas.map(idea => (
                <IdeaCard 
                  key={idea.id} 
                  idea={idea} 
                  onSave={toggleSaveIdea}
                  isSaved={!!savedIdeas.find(i => i.id === idea.id)}
                />
              ))}
            </div>

            <div className="bg-[#f4f4f5] p-12 rounded-[3rem] text-center mt-24 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Sparkles className="text-black" size={64} />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-black">Refine your strategy</h2>
              <p className="text-gray-600 mb-8 max-w-xl mx-auto text-lg">
                Not the right fit? Adjust your capital, risk tolerance, or industry focus to generate a new set of opportunities.
              </p>
              <button 
                onClick={() => setState(AppState.ONBOARDING)}
                className="bg-white border-2 border-[#e7e7e7] px-8 py-4 rounded-full font-bold hover:border-black transition-all text-black"
              >
                Refine Search Parameters
              </button>
            </div>
          </div>
        )}

        {state === AppState.DASHBOARD && (
          <Dashboard 
            savedIdeas={savedIdeas} 
            onNewGeneration={() => setState(AppState.ONBOARDING)}
            onRemoveIdea={removeSavedIdea}
          />
        )}
      </main>

      <footer className="border-t border-[#e7e7e7] py-12 px-6 mt-auto bg-[#f9f9f9]">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-extrabold tracking-tight text-black">
            IdeaForge<span className="text-[#f7c030]">.</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500 font-semibold">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-black transition-colors">Contact Support</a>
          </div>
          <div className="text-sm text-gray-400 font-medium">
            © 2026 IdeaForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
