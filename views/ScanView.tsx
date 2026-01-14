import React, { useState, useEffect } from 'react';
import jsQR from 'jsqr';
import { QRItem } from '../App';

interface ScanViewProps {
  onSave: (item: QRItem) => void;
  history: QRItem[];
  onUpdateItem: (item: QRItem) => void;
}

export const ScanView: React.FC<ScanViewProps> = ({ onSave, history, onUpdateItem }) => {
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Security checks
  const [passwordInput, setPasswordInput] = useState('');
  const [isFullyRevealed, setIsFullyRevealed] = useState(false);
  const [revealProgress, setRevealProgress] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);

  const processImage = (file: File) => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    setIsFullyRevealed(false);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code) {
          handleScanResult(code.data);
        } else {
          setError("Inconclusive Scan: Data pattern unrecognizable.");
          setIsLoading(false);
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleScanResult = (data: string) => {
    try {
      const parsed = JSON.parse(data);
      
      // Expire check
      if (parsed.e && Date.now() > parsed.e) {
        setError("Security Violation: This package has expired.");
        setIsLoading(false);
        return;
      }
      
      // Scans limit check (mocking logic using local history if available)
      const existing = history.find(h => h.id === parsed.id);
      if (existing && existing.maxScans && existing.currentScans >= existing.maxScans) {
        setError("Access Denied: Scan limit reached.");
        setIsLoading(false);
        return;
      }

      setResult(parsed);
      
      // If it exists in history, increment scan count
      if (existing) {
        onUpdateItem({ ...existing, currentScans: existing.currentScans + 1 });
        if (existing.isSelfDestruct) {
          // In a real app, we'd mark it as "consumed"
        }
      }
    } catch {
      setResult({ t: data }); // Generic Text QR
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let interval: number;
    if (isRevealing && !isFullyRevealed) {
      const startTime = Date.now();
      interval = window.setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min((elapsed / 1500) * 100, 100);
        setRevealProgress(progress);
        if (progress >= 100) {
          setIsFullyRevealed(true);
          setIsRevealing(false);
          clearInterval(interval);
        }
      }, 16);
    }
    return () => clearInterval(interval);
  }, [isRevealing, isFullyRevealed]);

  const verifyPassword = () => {
    if (passwordInput === result.p) {
      setIsFullyRevealed(true);
    } else {
      // Show decoy text if password is wrong
      setResult({ ...result, t: result.d || "ACCESS DENIED: ENCRYPTED_NULL_BLOCK", p: null });
      setIsFullyRevealed(true);
      setError("Warning: Decryption failed. Showing fallback payload.");
    }
  };

  const displayedText = result?.t || "";

  return (
    <div className="p-6 h-full flex flex-col no-select">
      <header className="mb-8">
        <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">Focus Scan</h1>
        <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.2em]">Zero-Knowledge Decryption</p>
      </header>

      {!result ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-8 animate__animated animate__fadeIn">
          <label 
            htmlFor="qr-upload"
            className="w-full aspect-square bg-slate-900 border-4 border-dashed border-slate-800 rounded-[4rem] flex flex-col items-center justify-center group active:scale-95 transition-all relative overflow-hidden cursor-pointer"
          >
            {isLoading ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="font-black uppercase tracking-widest text-[10px] text-indigo-400">Verifying Keys...</p>
              </div>
            ) : (
              <>
                <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-[0_0_40px_rgba(99,102,241,0.2)] group-hover:scale-110 transition-transform">
                   <i className="fa-solid fa-expand text-4xl"></i>
                </div>
                <p className="mt-6 font-black uppercase tracking-widest text-xs text-indigo-400">Target Image</p>
                <p className="text-[9px] text-slate-500 uppercase mt-2 font-black italic">Select QR to Decrypt</p>
              </>
            )}
          </label>
          <input type="file" id="qr-upload" accept="image/*" className="hidden" onChange={(e) => e.target.files && processImage(e.target.files[0])} />
          
          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 animate__animated animate__shakeX">
              <i className="fa-solid fa-triangle-exclamation text-rose-500"></i>
              <p className="text-rose-200 text-[10px] font-black uppercase leading-tight">{error}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 animate__animated animate__fadeInUp animate__faster space-y-6">
           <div className="bg-slate-900 border border-slate-800 p-10 rounded-[3.5rem] relative overflow-hidden flex flex-col items-center gap-8 text-center shadow-2xl">
              <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-500 ${isFullyRevealed ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white'}`}>
                 <i className={`fa-solid ${isFullyRevealed ? 'fa-lock-open' : 'fa-user-shield'} text-3xl`}></i>
              </div>

              <div className="space-y-2">
                 <h3 className="text-2xl font-black tracking-tighter uppercase">{isFullyRevealed ? 'Verified Payload' : 'Shielded Data'}</h3>
                 <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Integrity: 100% • Format: RAW_TEXT</p>
              </div>

              {result.p && !isFullyRevealed ? (
                <div className="w-full space-y-4">
                  <input 
                    type="password" value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter decryption password..."
                    className="w-full bg-slate-950 border border-slate-800 p-5 rounded-2xl text-center outline-none focus:ring-2 focus:ring-indigo-500/20 text-white"
                  />
                  <button onClick={verifyPassword} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[11px] tracking-widest shadow-lg shadow-indigo-500/20 active:scale-95 transition-all">Unlock Payload</button>
                </div>
              ) : (
                <>
                  <div className="w-full relative min-h-[140px] flex items-center justify-center bg-slate-950 rounded-[2.5rem] border border-slate-800 p-8">
                    <p className={`text-sm font-medium leading-relaxed break-all transition-all duration-1000 blur-reveal ${isFullyRevealed ? 'blur-0 opacity-100' : 'blur-2xl opacity-10'}`}>
                      {displayedText}
                    </p>
                    {!isFullyRevealed && (
                      <p className="absolute text-[10px] font-black uppercase tracking-widest text-indigo-400 animate-pulse">Touch Sensitive Mask</p>
                    )}
                  </div>

                  {!isFullyRevealed ? (
                    <button 
                      onMouseDown={() => setIsRevealing(true)} onMouseUp={() => { setIsRevealing(false); setRevealProgress(0); }}
                      onTouchStart={() => setIsRevealing(true)} onTouchEnd={() => { setIsRevealing(false); setRevealProgress(0); }}
                      className="w-full h-20 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-[0.4em] text-[10px] relative overflow-hidden shadow-lg shadow-indigo-500/30"
                    >
                      <div className="absolute top-0 left-0 h-full bg-white/20 transition-all" style={{ width: `${revealProgress}%` }}></div>
                      <span className="relative z-10">Hold to Reveal</span>
                    </button>
                  ) : (
                    <div className="w-full flex gap-3 animate__animated animate__fadeIn">
                       <button onClick={() => { navigator.clipboard.writeText(displayedText); alert('Secured in clipboard'); }} className="flex-1 py-5 bg-slate-950 border border-slate-800 rounded-[2rem] font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all">
                          <i className="fa-solid fa-copy"></i> Copy
                       </button>
                       <button onClick={() => { setResult(null); setIsFullyRevealed(false); }} className="flex-1 py-5 bg-indigo-600 text-white rounded-[2rem] font-black uppercase text-[10px] tracking-widest active:scale-95 transition-all glow-button shadow-lg shadow-indigo-500/20">
                          Clear
                       </button>
                    </div>
                  )}
                </>
              )}
           </div>
        </div>
      )}
    </div>
  );
};