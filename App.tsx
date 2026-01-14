import React, { useState, useEffect } from 'react';
import { CreateView } from './views/CreateView';
import { ScanView } from './views/ScanView';
import { HistoryView } from './views/HistoryView';
import { SettingsView } from './views/SettingsView';
import { BottomNav } from './components/BottomNav';
import { PasscodeOverlay } from './components/PasscodeOverlay';

export type Tab = 'create' | 'scan' | 'history' | 'settings';
export type Category = 'secret' | 'work' | 'study';

export interface QRItem {
  id: string;
  title: string;
  notes?: string;
  text: string; // Primary content or first message in multi-text
  multiMessages?: string[];
  category: Category;
  createdAt: number;
  
  // Security Pro Features
  password?: string;
  decoyText?: string;
  expiry?: number;
  maxScans?: number;
  currentScans: number;
  isSelfDestruct?: boolean;
  
  // Design Pro Features
  design: {
    fgColor: string;
    bgColor: string;
    gradient?: boolean;
    dotsStyle: 'square' | 'dots' | 'rounded';
    logo?: string;
  };
  
  isFavorite?: boolean;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('create');
  const [history, setHistory] = useState<QRItem[]>([]);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [appPasscode, setAppPasscode] = useState<string | null>(localStorage.getItem('app_passcode'));
  const [darkMode, setDarkMode] = useState<boolean>(true); // Default to AMOLED Pro dark mode

  useEffect(() => {
    const saved = localStorage.getItem('qr_history_pro');
    if (saved) setHistory(JSON.parse(saved));
    if (appPasscode) setIsLocked(true);
    
    // Default to dark mode for "Pro" feel
    document.documentElement.classList.add('dark');
  }, [appPasscode]);

  useEffect(() => {
    localStorage.setItem('qr_history_pro', JSON.stringify(history));
  }, [history]);

  const addToHistory = (item: QRItem) => {
    setHistory(prev => [item, ...prev]);
  };

  const updateHistoryItem = (updatedItem: QRItem) => {
    setHistory(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
  };

  const removeFromHistory = (id: string) => {
    setHistory(prev => prev.filter(i => i.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setHistory(prev => prev.map(i => i.id === id ? { ...i, isFavorite: !i.isFavorite } : i));
  };

  const updateAppPasscode = (code: string | null) => {
    if (code) localStorage.setItem('app_passcode', code);
    else localStorage.removeItem('app_passcode');
    setAppPasscode(code);
  };

  if (isLocked && appPasscode) {
    return <PasscodeOverlay correctPasscode={appPasscode} onSuccess={() => setIsLocked(false)} />;
  }

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 relative overflow-hidden selection:bg-indigo-500/30">
      <div className="flex-1 scroll-container">
        <div className="animate__animated animate__fadeIn animate__faster h-full">
          {activeTab === 'create' && <CreateView onSave={addToHistory} />}
          {activeTab === 'scan' && <ScanView onSave={addToHistory} history={history} onUpdateItem={updateHistoryItem} />}
          {activeTab === 'history' && (
            <HistoryView 
              items={history} 
              onDelete={removeFromHistory} 
              onToggleFavorite={toggleFavorite} 
              onUpdateItem={updateHistoryItem}
            />
          )}
          {activeTab === 'settings' && (
            <SettingsView 
              darkMode={darkMode} 
              onToggleTheme={() => {}} // Forced dark mode for Pro version
              passcode={appPasscode}
              onUpdatePasscode={updateAppPasscode}
              onClearHistory={() => setHistory([])}
            />
          )}
        </div>
      </div>
      
      <div className="pb-[calc(env(safe-area-inset-bottom)+1.5rem)] px-6">
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
};

export default App;