import React from 'react';
import { Linkedin, Briefcase, Search, LayoutTemplate } from 'lucide-react';

const platforms = [
  { id: 'LinkedIn', label: 'LinkedIn', icon: Linkedin, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { id: 'Naukri', label: 'Naukri', icon: Briefcase, color: 'text-sky-500', bg: 'bg-sky-50', border: 'border-sky-200' },
  { id: 'Indeed', label: 'Indeed', icon: Search, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-200' },
  { id: 'Glassdoor', label: 'Glassdoor', icon: LayoutTemplate, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
];

const PlatformSelector = ({ selectedPlatforms, setSelectedPlatforms }) => {
  const togglePlatform = (platformId) => {
    setSelectedPlatforms((prev) => 
      prev.includes(platformId)
        ? prev.filter((p) => p !== platformId)
        : [...prev, platformId]
    );
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">Platform Selection</h2>
      <p className="text-sm text-slate-500 mb-6">Select the platforms where you want to publish this job post.</p>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {platforms.map(({ id, label, icon: Icon, color, bg, border }) => {
          const isSelected = selectedPlatforms.includes(id);
          return (
            <div
              key={id}
              onClick={() => togglePlatform(id)}
              className={`
                cursor-pointer rounded-xl border p-4 flex flex-col items-center justify-center gap-3 transition-all duration-200
                ${isSelected ? `${bg} ${border} ring-2 ring-blue-500 ring-offset-2` : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'}
              `}
            >
              <div className={`p-2 rounded-full ${isSelected ? 'bg-white shadow-sm' : 'bg-slate-100'}`}>
                <Icon className={`w-6 h-6 ${isSelected ? color : 'text-slate-400'}`} />
              </div>
              <span className={`font-medium text-sm ${isSelected ? 'text-slate-800' : 'text-slate-600'}`}>
                {label}
              </span>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                isSelected ? 'border-blue-500 bg-blue-500' : 'border-slate-300'
              }`}>
                {isSelected && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PlatformSelector;
