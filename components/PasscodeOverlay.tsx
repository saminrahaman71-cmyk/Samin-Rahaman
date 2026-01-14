
import React, { useState } from 'react';

interface PasscodeOverlayProps {
  correctPasscode: string;
  onSuccess: () => void;
}

export const PasscodeOverlay: React.FC<PasscodeOverlayProps> = ({ correctPasscode, onSuccess }) => {
  const [pin, setPin] = useState('');

  const handleDigit = (digit: string) => {
    if (pin.length >= 4) return;
    const newPin = pin + digit;
    setPin(newPin);
    if (newPin === correctPasscode) {
      setTimeout(onSuccess, 300);
    } else if (newPin.length === 4) {
      setTimeout(() => setPin(''), 500);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-dark flex flex-col items-center justify-center p-8 space-y-12 animate__animated animate__fadeIn">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-indigo-500/20">
          <i className="fa-solid fa-shield-halved text-white text-3xl"></i>
        </div>
        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Vault Locked</h2>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Enter security PIN</p>
      </div>

      <div className="flex gap-4">
        {[0, 1, 2, 3].map(i => (
          <div 
            key={i} 
            className={`w-4 h-4 rounded-full transition-all duration-300 ${pin.length > i ? 'bg-indigo-500 scale-125 shadow-lg shadow-indigo-500/50' : 'bg-slate-800'}`}
          ></div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-xs">
        {['1','2','3','4','5','6','7','8','9','','0','<'].map((k, i) => (
          <button 
            key={i}
            onClick={() => {
              if (k === '<') setPin(pin.slice(0, -1));
              else if (k) handleDigit(k);
            }}
            className={`h-20 w-full rounded-full flex items-center justify-center text-2xl font-bold transition-all active:bg-indigo-600 active:scale-90 
              ${k ? 'text-white' : 'pointer-events-none opacity-0'} 
              ${k === '<' ? 'text-slate-500' : 'bg-slate-900/50'}`}
          >
            {k === '<' ? <i className="fa-solid fa-backspace text-xl"></i> : k}
          </button>
        ))}
      </div>
    </div>
  );
};
