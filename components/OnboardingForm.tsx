
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ChevronRight, ChevronLeft, Check, Sparkles, ShieldCheck } from 'lucide-react';

interface OnboardingFormProps {
  onSubmit: (profile: UserProfile) => void;
}

export const OnboardingForm: React.FC<OnboardingFormProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    skills: [],
    industry: '',
    experienceYears: 5,
    availableTime: 10,
    capital: 5000,
    riskTolerance: 'Moderate',
    businessModels: [],
    geographicFocus: 'Global'
  });

  const [skillInput, setSkillInput] = useState('');

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const addSkill = () => {
    if (skillInput && !profile.skills.includes(skillInput)) {
      setProfile({ ...profile, skills: [...profile.skills, skillInput] });
      setSkillInput('');
    }
  };

  const toggleModel = (model: string) => {
    const current = profile.businessModels;
    setProfile({
      ...profile,
      businessModels: current.includes(model) 
        ? current.filter(m => m !== model) 
        : [...current, model]
    });
  };

  return (
    <div className="max-w-2xl mx-auto pt-32 px-6 min-h-screen">
      <div className="bg-white rounded-[2.5rem] border border-[#e7e7e7] shadow-xl p-8 md:p-12 relative overflow-hidden">
        
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-[#f4f4f5]">
           <div className="h-full bg-black transition-all duration-500 ease-out" style={{ width: `${(step / 4) * 100}%` }} />
        </div>
        
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <span className="text-xs font-bold tracking-widest text-[#f7c030] uppercase mb-2 block">Step 01</span>
                <h2 className="text-4xl font-bold mb-3 text-black tracking-tight">Your Expertise</h2>
                <p className="text-gray-500 text-lg">We'll match business ideas to your unique strengths.</p>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-bold text-black uppercase tracking-wider">Skills & Mastery</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="e.g. React, Marketing, Woodworking"
                  className="flex-1 bg-[#f4f4f5] border-0 rounded-xl px-6 py-4 text-black placeholder-gray-400 focus:ring-2 focus:ring-black focus:outline-none transition-all"
                />
                <button onClick={addSkill} className="bg-black text-white px-6 py-4 rounded-xl font-bold hover:bg-[#333] transition-colors">Add</button>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {profile.skills.map(s => (
                  <span key={s} className="bg-[#f4f4f5] text-black font-medium px-4 py-2 rounded-full text-sm border border-[#e7e7e7]">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-black uppercase tracking-wider">Primary Industry</label>
              <select 
                value={profile.industry}
                onChange={(e) => setProfile({...profile, industry: e.target.value})}
                className="w-full bg-[#f4f4f5] border-0 rounded-xl px-6 py-4 text-black focus:ring-2 focus:ring-black focus:outline-none appearance-none cursor-pointer"
              >
                <option value="">Select industry...</option>
                <option value="Tech">Technology / Software</option>
                <option value="Finance">Finance / Fintech</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
                <option value="E-commerce">Retail / E-commerce</option>
                <option value="Real Estate">Real Estate</option>
              </select>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
                <span className="text-xs font-bold tracking-widest text-[#f7c030] uppercase mb-2 block">Step 02</span>
                <h2 className="text-4xl font-bold mb-3 text-black tracking-tight">Resources</h2>
                <p className="text-gray-500 text-lg">Define the boundaries of your new venture.</p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-[#f4f4f5] p-6 rounded-2xl">
                  <div className="flex justify-between mb-4">
                    <label className="text-sm font-bold text-black">Time Availability</label>
                    <span className="text-black font-bold bg-white px-3 py-1 rounded-lg shadow-sm">{profile.availableTime} hrs/week</span>
                  </div>
                  <input 
                    type="range" min="1" max="60" 
                    value={profile.availableTime}
                    onChange={(e) => setProfile({...profile, availableTime: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-black"
                  />
              </div>

              <div className="bg-[#f4f4f5] p-6 rounded-2xl">
                  <div className="flex justify-between mb-4">
                    <label className="text-sm font-bold text-black">Startup Capital</label>
                    <span className="text-black font-bold bg-white px-3 py-1 rounded-lg shadow-sm">${profile.capital.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" min="0" max="100000" step="500"
                    value={profile.capital}
                    onChange={(e) => setProfile({...profile, capital: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-black"
                  />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
                <span className="text-xs font-bold tracking-widest text-[#f7c030] uppercase mb-2 block">Step 03</span>
                <h2 className="text-4xl font-bold mb-3 text-black tracking-tight">Preferences</h2>
                <p className="text-gray-500 text-lg">Curate the types of businesses you want to build.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {['SaaS', 'Services', 'E-commerce', 'Content', 'Local Biz', 'App'].map(model => (
                <button
                  key={model}
                  onClick={() => toggleModel(model)}
                  className={`p-4 rounded-xl border-2 transition-all text-left flex justify-between items-center font-semibold ${
                    profile.businessModels.includes(model) 
                    ? 'border-black bg-black text-white' 
                    : 'border-[#e7e7e7] bg-white hover:border-gray-300 text-gray-500'
                  }`}
                >
                  {model}
                  {profile.businessModels.includes(model) && <Check size={18} className="text-[#f7c030]" />}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <label className="text-sm font-bold text-black uppercase tracking-wider">Risk Tolerance</label>
              <div className="flex gap-0 bg-[#f4f4f5] p-1 rounded-xl">
                {(['Conservative', 'Moderate', 'Aggressive'] as const).map(risk => (
                  <button
                    key={risk}
                    onClick={() => setProfile({...profile, riskTolerance: risk})}
                    className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                      profile.riskTolerance === risk 
                      ? 'bg-white text-black shadow-md' 
                      : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    {risk}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
                <span className="text-xs font-bold tracking-widest text-[#f7c030] uppercase mb-2 block">Final Step</span>
                <h2 className="text-4xl font-bold mb-3 text-black tracking-tight">Market Scope</h2>
                <p className="text-gray-500 text-lg">Determine the geographic reach of your analysis.</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex p-1 bg-[#f4f4f5] rounded-xl">
                {(['Local', 'National', 'Global'] as const).map(focus => (
                  <button
                    key={focus}
                    onClick={() => setProfile({...profile, geographicFocus: focus})}
                    className={`flex-1 py-4 rounded-lg font-bold transition-all ${
                      profile.geographicFocus === focus 
                      ? 'bg-white text-black shadow-md' 
                      : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    {focus}
                  </button>
                ))}
              </div>
              
              <div className="bg-[#fffbeb] p-8 rounded-2xl border border-[#f7c030]/30">
                <h4 className="font-bold text-lg mb-3 flex items-center gap-2 text-black">
                  <ShieldCheck className="text-[#f7c030]" size={24} />
                  Ready for Generation
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  By clicking generate, we will access live market data from sources like Reddit, Product Hunt, and TechCrunch to identify opportunities that align with your profile.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-12 pt-8 border-t border-[#f4f4f5]">
          <button 
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center gap-2 font-bold transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-gray-400 hover:text-black'}`}
          >
            <ChevronLeft size={20} /> Back
          </button>
          
          {step < 4 ? (
            <button 
              onClick={nextStep}
              className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#333] transition-all"
            >
              Next <ChevronRight size={20} />
            </button>
          ) : (
            <button 
              onClick={() => onSubmit(profile)}
              className="bg-[#f7c030] text-black px-10 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#eec14b] transition-all shadow-lg shadow-[#f7c030]/20"
            >
              Generate Ideas <Sparkles size={20} className="text-black" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
