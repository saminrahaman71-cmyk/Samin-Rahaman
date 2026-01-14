
import React from 'react';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  passcodeSet: boolean;
  onSetPasscode: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDarkMode, onToggleTheme, passcodeSet, onSetPasscode }) => {
  return (
    <header className="px-6 pt-8 pb-4 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-6">
        <button 
          onClick={onToggleTheme}
          className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors"
        >
          <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
        </button>
        <button 
          onClick={onSetPasscode}
          className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-tighter flex items-center gap-2 border ${passcodeSet ? 'border-indigo-200 text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:border-indigo-800' : 'border-slate-200 text-slate-400 bg-slate-50 dark:bg-slate-800 dark:border-slate-700'}`}
        >
          <i className={`fa-solid ${passcodeSet ? 'fa-lock' : 'fa-lock-open'}`}></i>
          {passcodeSet ? 'Secure Mode' : 'Add Passcode'}
        </button>
      </div>
      
      <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mb-3 shadow-xl shadow-indigo-200 dark:shadow-none ring-4 ring-indigo-50 dark:ring-slate-800">
        <i className="fa-solid fa-user-shield text-white text-2xl"></i>
      </div>
      <h1 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight">Secure QR</h1>
      <p className="text-slate-400 dark:text-slate-500 text-[11px] font-bold uppercase tracking-widest mt-1">Encrypted by Design</p>
    </header>
  );
};
