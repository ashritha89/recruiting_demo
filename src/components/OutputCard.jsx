import React, { useState } from 'react';
import { Copy, CheckCircle } from 'lucide-react';

const OutputCard = ({ platform, content }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPlatformColors = (platform) => {
    switch (platform) {
      case 'LinkedIn':
        return 'border-blue-200 bg-blue-50/50 text-blue-800';
      case 'Naukri':
        return 'border-sky-200 bg-sky-50/50 text-sky-800';
      case 'Indeed':
        return 'border-indigo-200 bg-indigo-50/50 text-indigo-800';
      case 'Glassdoor':
        return 'border-emerald-200 bg-emerald-50/50 text-emerald-800';
      default:
        return 'border-slate-200 bg-slate-50/50 text-slate-800';
    }
  };

  return (
    <div className={`rounded-xl border shadow-sm transition-all hover:shadow-md bg-white overflow-hidden`}>
      <div className={`px-4 py-3 border-b flex justify-between items-center ${getPlatformColors(platform)}`}>
        <div className="flex items-center gap-2">
          <h3 className="font-semibold">{platform}</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-white/60 font-medium">
            Optimized
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="p-1.5 rounded-md hover:bg-white/50 transition-colors flex items-center gap-1 text-sm font-medium"
          title="Copy to clipboard"
        >
          {copied ? (
            <span className="flex items-center text-green-600 gap-1"><CheckCircle className="w-4 h-4" /> Copied!</span>
          ) : (
            <span className="flex items-center gap-1"><Copy className="w-4 h-4" /> Copy</span>
          )}
        </button>
      </div>
      <div className="p-5">
        <textarea
          readOnly
          className="w-full h-48 bg-transparent resize-none outline-none text-slate-700 text-sm font-mono leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100"
          value={content}
        />
      </div>
    </div>
  );
};

export default OutputCard;
