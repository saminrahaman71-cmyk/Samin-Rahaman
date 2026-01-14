
import React from 'react';

interface SettingsViewProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  passcode: string | null;
  onUpdatePasscode: (code: string | null) => void;
  onClearHistory: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ 
  darkMode, 
  onToggleTheme, 
  passcode, 
  onUpdatePasscode, 
  onClearHistory 
}) => {
  
  const handlePasscodeToggle = () => {
    if (passcode) {
      onUpdatePasscode(null);
    } else {
      const pin = prompt("Set a 4-digit PIN for app access:");
      if (pin && pin.length === 4) {
        onUpdatePasscode(pin);
      } else if (pin) {
        alert("PIN must be 4 digits.");
      }
    }
  };

  return (
    <div className="p-6 space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Configure your privacy preference.</p>
      </header>

      <div className="space-y-4">
        <section className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-500">
                <i className="fa-solid fa-moon"></i>
              </div>
              <span className="font-bold">Dark Mode</span>
            </div>
            <button 
              onClick={onToggleTheme}
              className={`w-14 h-8 rounded-full transition-all flex items-center px-1 ${darkMode ? 'bg-indigo-600 justify-end' : 'bg-slate-200 justify-start'}`}
            >
              <div className="w-6 h-6 bg-white rounded-full shadow-md"></div>
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-500">
                <i className="fa-solid fa-key"></i>
              </div>
              <div>
                <p className="font-bold">App Lock</p>
                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{passcode ? 'ACTIVE' : 'DISABLED'}</p>
              </div>
            </div>
            <button 
              onClick={handlePasscodeToggle}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${passcode ? 'bg-rose-50 text-rose-500' : 'bg-indigo-600 text-white'}`}
            >
              {passcode ? 'Disable' : 'Enable'}
            </button>
          </div>
        </section>

        <section className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Data Management</h3>
          <button 
            onClick={() => {
              if (confirm('Erase all vault items? This cannot be undone.')) onClearHistory();
            }}
            className="w-full py-4 text-left px-4 rounded-2xl hover:bg-rose-50 dark:hover:bg-rose-900/20 text-rose-500 font-bold transition-colors flex items-center gap-3"
          >
             <i className="fa-solid fa-trash-arrow-up"></i>
             Clear Vault
          </button>
        </section>

        <div className="text-center pt-10">
          <p className="text-[10px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.2em]">Secure QR Pro v2.1.0</p>
          <p className="text-[9px] text-slate-400 mt-2">End-to-End On-Device Privacy Application</p>
        </div>
      </div>
    </div>
  );
};
