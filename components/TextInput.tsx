
import React from 'react';

interface TextInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  error?: string;
  onClear: () => void;
}

export const TextInput: React.FC<TextInputProps> = ({ value, onChange, placeholder, error, onClear }) => {
  return (
    <div className="relative group">
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full min-h-[140px] p-5 bg-slate-50 dark:bg-slate-800/50 border-2 rounded-[2rem] outline-none transition-all resize-none text-slate-700 dark:text-slate-200 font-medium
          ${error 
            ? 'border-rose-100 dark:border-rose-900 focus:border-rose-400' 
            : 'border-transparent focus:border-indigo-400 focus:bg-white dark:focus:bg-slate-800 focus:shadow-xl focus:shadow-indigo-50/50 dark:focus:shadow-none'
          }`}
      />
      {value && (
        <button 
          onClick={onClear}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      )}
      <div className="absolute right-5 bottom-4 text-slate-300 dark:text-slate-600 text-[10px] font-bold uppercase tracking-widest">
        {value.length} / 1000
      </div>
    </div>
  );
};
