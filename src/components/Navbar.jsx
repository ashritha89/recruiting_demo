import React from 'react';
import { Briefcase } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              JobPost AI
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-slate-500 hover:text-slate-900 font-medium text-sm transition-colors">
              Templates
            </button>
            <button className="text-slate-500 hover:text-slate-900 font-medium text-sm transition-colors">
              History
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold border border-slate-300">
              U
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
