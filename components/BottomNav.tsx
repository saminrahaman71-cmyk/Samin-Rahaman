import React from 'react';
import { Tab } from '../App';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: Tab; icon: string; label: string }[] = [
    { id: 'create', icon: 'fa-plus-large', label: 'Forge' },
    { id: 'scan', icon: 'fa-expand', label: 'Scan' },
    { id: 'history', icon: 'fa-shield-halved', label: 'Vault' },
    { id: 'settings', icon: 'fa-gear', label: 'Pro Prefs' },
  ];

  const activeIndex = tabs.findIndex(t => t.id === activeTab);

  return (
    <nav className="h-18 bg-black border border-slate-800 rounded-[2.5rem] shadow-[0_20px_40px_rgba(0,0,0,0.8)] relative overflow-hidden flex items-center px-4">
      <div className="flex justify-around items-center w-full relative h-full">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center transition-all duration-500 relative z-10 w-full h-full
                ${isActive ? 'text-indigo-500 scale-110' : 'text-slate-600'}`}
            >
              <div className={`text-xl mb-1 ${isActive ? 'animate__animated animate__pulse animate__infinite' : ''}`}>
                <i className={`fa-solid ${tab.icon}`}></i>
              </div>
              <span className={`text-[7px] font-black uppercase tracking-[0.2em] transition-colors ${isActive ? 'text-indigo-400' : 'text-slate-700'}`}>{tab.label}</span>
              
              {isActive && (
                <div className="absolute inset-0 bg-indigo-500/10 blur-2xl rounded-full scale-150 animate-pulse pointer-events-none"></div>
              )}
            </button>
          );
        })}
        
        <div 
          className="absolute h-[4px] w-6 bg-indigo-500 rounded-full bottom-2 transition-all duration-500 cubic-bezier(0.175, 0.885, 0.32, 1.275) shadow-[0_0_15px_rgba(99,102,241,1)]" 
          style={{ left: `${(activeIndex * (100 / tabs.length)) + (100 / (tabs.length * 2))}%`, transform: 'translateX(-50%)' }}
        ></div>
      </div>
    </nav>
  );
};