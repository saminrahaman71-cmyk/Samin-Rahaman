
import React from 'react';

interface SecureResultProps {
  data: string;
  isRevealed: boolean;
  onReveal: () => void;
  onReset: () => void;
}

export const SecureResult: React.FC<SecureResultProps> = ({ data, isRevealed, onReveal, onReset }) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(data);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-6 animate-in fade-in zoom-in">
      <div className="p-8 bg-indigo-50/50 dark:bg-indigo-900/10 border-2 border-indigo-100 dark:border-indigo-900/30 rounded-[2.5rem] text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <i className={`fa-solid ${isRevealed ? 'fa-eye' : 'fa-eye-slash'} text-2xl`}></i>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-slate-800 dark:text-white">
            {isRevealed ? 'Revealed Content' : 'Hidden Contents'}
          </h4>
          <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-1">
            {isRevealed ? 'Original Text' : 'Decoded but masked'}
          </p>
        </div>

        {isRevealed ? (
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl text-left border border-indigo-100 dark:border-indigo-800 break-words max-h-60 overflow-y-auto font-medium text-slate-700 dark:text-slate-200 shadow-sm">
            {data}
          </div>
        ) : (
          <div className="bg-slate-100 dark:bg-slate-800/50 p-6 rounded-2xl text-center border-2 border-dashed border-slate-200 dark:border-slate-800 italic text-slate-400 text-sm">
            This QR contains hidden text. Tap reveal to view.
          </div>
        )}

        <div className="flex gap-2">
          {!isRevealed ? (
            <button 
              onClick={onReveal}
              className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 dark:shadow-none hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-unlock"></i>
              Reveal Text
            </button>
          ) : (
            <button 
              onClick={handleCopy}
              className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-100 dark:shadow-none hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
            >
              <i className="fa-solid fa-copy"></i>
              Copy Text
            </button>
          )}
        </div>
      </div>

      <button 
        onClick={onReset}
        className="w-full py-3 text-slate-400 dark:text-slate-500 font-bold text-xs uppercase tracking-widest hover:text-indigo-500 transition-colors"
      >
        <i className="fa-solid fa-arrow-left mr-2"></i>
        Scan Another
      </button>
    </div>
  );
};
