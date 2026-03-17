import React from 'react';
import Navbar from './components/Navbar';
import JobForm from './components/JobForm';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-1">
        <div className="pt-8 md:pt-12">
          <div className="text-center mb-10 max-w-2xl mx-auto px-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-4 sm:text-5xl">
              Create the <span className="text-blue-600">Perfect</span> Job Post
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed">
              Instantly generate tailored, high-converting job descriptions for your target hiring platforms. Just fill in the details below.
            </p>
          </div>
          <JobForm />
        </div>
      </main>
      
      <footer className="mt-auto border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} JobPost AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
