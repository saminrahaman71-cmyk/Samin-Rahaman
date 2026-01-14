import React, { useState } from 'react';
import { QRItem } from '../App';

interface HistoryViewProps {
  items: QRItem[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onUpdateItem: (item: QRItem) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ items, onDelete, onToggleFavorite, onUpdateItem }) => {
  const [filter, setFilter] = useState<'all' | 'secret' | 'work' | 'study'>('all');

  const filtered = items.filter(item => filter === 'all' || item.category === filter);

  const getCatColor = (cat: string) => {
    switch(cat) {
      case 'secret': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      case 'work': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      case 'study': return 'text-sky-500 bg-sky-500/10 border-sky-500/20';
      default: return 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20';
    }
  };

  return (
    <div className="p-6 h-full flex flex-col no-select">
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">The Vault</h1>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Encrypted Local Storage</p>
        </div>
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
           <i className="fa-solid fa-box-archive text-white text-xl"></i>
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-4 scroll-container mb-4">
        {(['all', 'secret', 'work', 'study'] as const).map((f) => (
          <button 
            key={f} onClick={() => setFilter(f)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all ${filter === f ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' : 'bg-slate-900 border-slate-800 text-slate-500'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pb-20 scroll-container">
        {filtered.length > 0 ? filtered.map((item, idx) => (
          <div 
            key={item.id} 
            className="p-6 bg-slate-900 border border-slate-800 rounded-[2.5rem] flex flex-col gap-4 animate__animated animate__fadeInUp animate__faster shadow-xl"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <div className="flex items-center gap-5">
              <div 
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${getCatColor(item.category)}`}
              >
                <i className={`fa-solid ${item.category === 'secret' ? 'fa-user-secret' : item.category === 'work' ? 'fa-briefcase' : 'fa-graduation-cap'} text-xl`}></i>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-white truncate text-base tracking-tight">{item.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                   <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">{new Date(item.createdAt).toLocaleDateString()}</span>
                   <div className="w-1 h-1 rounded-full bg-slate-700"></div>
                   <span className="text-[8px] font-black uppercase tracking-widest text-indigo-400">{item.currentScans} Scans</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => onToggleFavorite(item.id)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${item.isFavorite ? 'text-amber-500 bg-amber-500/10' : 'text-slate-700 bg-slate-950'}`}
                >
                  <i className={`fa-${item.isFavorite ? 'solid' : 'regular'} fa-star`}></i>
                </button>
                <button onClick={() => confirm('Purge archive?') && onDelete(item.id)} className="w-10 h-10 rounded-xl flex items-center justify-center text-rose-500 bg-rose-500/10 active:bg-rose-500/20 transition-all">
                  <i className="fa-solid fa-trash-can text-sm"></i>
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
               <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                     <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[8px] font-black text-indigo-400">P</div>
                     <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[8px] font-black text-emerald-400">E</div>
                     <div className="w-6 h-6 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[8px] font-black text-amber-400">L</div>
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-600">Shield Status: Active</span>
               </div>
               <div className="flex items-center gap-2 bg-emerald-500/10 px-2 py-1 rounded-lg">
                  <span className="text-[8px] font-black uppercase text-emerald-500">Health: High</span>
               </div>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center h-full opacity-20 text-center space-y-4 py-20">
             <i className="fa-solid fa-shield-virus text-6xl"></i>
             <p className="font-black uppercase tracking-widest text-xs">Zero Archives Present</p>
          </div>
        )}
      </div>
    </div>
  );
};