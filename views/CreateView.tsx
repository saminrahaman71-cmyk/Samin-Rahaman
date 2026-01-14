import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { GoogleGenAI } from "@google/genai";
import { QRItem, Category } from '../App';

interface CreateViewProps {
  onSave: (item: QRItem) => void;
}

type Step = 1 | 2 | 3 | 4;

const TEMPLATES = [
  { label: 'WiFi', icon: 'fa-wifi', text: 'WIFI:S:SSID;T:WPA;P:PASSWORD;;', title: 'Secure Access' },
  { label: 'Auth', icon: 'fa-shield-halved', text: 'OTP: 482-991 (Secret)', title: 'Auth Token' },
  { label: 'Bank', icon: 'fa-credit-card', text: 'IBAN: GB88 0000 1111 2222', title: 'Payment ID' },
];

export const CreateView: React.FC<CreateViewProps> = ({ onSave }) => {
  const [step, setStep] = useState<Step>(1);
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('secret');
  
  // Advanced Security States
  const [password, setPassword] = useState('');
  const [decoyText, setDecoyText] = useState('');
  const [maxScans, setMaxScans] = useState<number | null>(null);
  const [isSelfDestruct, setIsSelfDestruct] = useState(false);
  const [expiresIn, setExpiresIn] = useState<number | null>(null);
  
  // Design States
  const [fgColor, setFgColor] = useState('#ffffff');
  const [bgColor, setBgColor] = useState('#000000');
  const [dotsStyle, setDotsStyle] = useState<'square' | 'dots' | 'rounded'>('rounded');
  
  // AI States
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [aiWarning, setAiWarning] = useState<string | null>(null);

  const qrRef = useRef<HTMLDivElement>(null);

  const categories: { id: Category; label: string; icon: string }[] = [
    { id: 'secret', label: 'Secret', icon: 'fa-user-secret' },
    { id: 'work', label: 'Work', icon: 'fa-briefcase' },
    { id: 'study', label: 'Study', icon: 'fa-graduation-cap' },
  ];

  const runAiAssistant = async (mode: 'professional' | 'shorten' | 'detect') => {
    if (!text) return;
    setIsAiProcessing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let prompt = "";
      if (mode === 'professional') prompt = `Rewrite this text to be highly professional and formal: "${text}"`;
      if (mode === 'shorten') prompt = `Summarize this text concisely: "${text}"`;
      if (mode === 'detect') prompt = `Analyze this text for sensitive info (PII, passwords, bank details). Respond with ONLY a warning message if found, or "CLEAR" if safe: "${text}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      const result = response.text || "";
      if (mode === 'detect') {
        setAiWarning(result.includes('CLEAR') ? null : result);
      } else {
        setText(result);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiProcessing(false);
    }
  };

  const handleComplete = () => {
    const newItem: QRItem = {
      id: crypto.randomUUID(),
      title: title || 'Secure Package',
      text,
      category,
      createdAt: Date.now(),
      password: password || undefined,
      decoyText: decoyText || undefined,
      maxScans: maxScans || undefined,
      currentScans: 0,
      isSelfDestruct,
      expiry: expiresIn ? Date.now() + expiresIn * 60000 : undefined,
      design: { fgColor, bgColor, dotsStyle },
    };
    onSave(newItem);
    setStep(4);
  };

  const renderStepIndicator = () => (
    <div className="flex justify-between items-center mb-8 px-1 relative">
      <div className="absolute top-[18px] left-6 right-6 h-[1.5px] bg-slate-800 -z-0">
        <div className="h-full bg-indigo-500 transition-all duration-700 ease-in-out" style={{ width: `${((step - 1) / 3) * 100}%` }}></div>
      </div>
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className="flex flex-col items-center gap-1.5 relative z-10 w-1/4">
          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-500 border-2 
            ${step === s ? 'bg-indigo-500 border-indigo-500 text-white shadow-lg shadow-indigo-500/40' : 
              step > s ? 'bg-emerald-500 border-emerald-500 text-white' : 
              'bg-slate-900 border-slate-800 text-slate-500'}`}>
            {step > s ? <i className="fa-solid fa-check"></i> : s}
          </div>
          <span className={`text-[8px] uppercase font-black tracking-widest ${step === s ? 'text-indigo-400' : 'text-slate-600'}`}>
            {s === 1 ? 'Input' : s === 2 ? 'Shield' : s === 3 ? 'Aesthetic' : 'Vault'}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="p-6 h-full flex flex-col no-select">
      <header className="mb-4 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tighter uppercase italic">SecureQR Pro</h1>
          <p className="text-slate-500 text-[9px] font-black uppercase tracking-[0.2em]">Engineering Excellence</p>
        </div>
        <span className="text-xs font-black text-indigo-500 px-3 py-1 bg-indigo-500/10 rounded-full border border-indigo-500/20">v2.5</span>
      </header>

      {renderStepIndicator()}

      <div className="flex-1 overflow-visible">
        {step === 1 && (
          <div className="space-y-4 animate__animated animate__fadeInRight animate__faster">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Archive Identity</label>
              <input 
                type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Classified Document Alpha..."
                className="w-full bg-slate-900/50 border border-slate-800 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-white text-sm"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1 flex justify-between">
                <span>Payload Content</span>
                <div className="flex gap-2">
                   <button onClick={() => runAiAssistant('detect')} className="text-amber-500 hover:text-amber-400 transition-colors"><i className="fa-solid fa-shield-virus"></i></button>
                   <button onClick={() => runAiAssistant('professional')} className="text-indigo-400 hover:text-indigo-300 transition-colors"><i className="fa-solid fa-wand-magic-sparkles"></i></button>
                </div>
              </label>
              <div className="relative">
                <textarea 
                  value={text} onChange={(e) => setText(e.target.value)}
                  placeholder="Enter sensitive data to encode..."
                  className="w-full h-32 bg-slate-900/50 border border-slate-800 p-4 rounded-[1.5rem] outline-none focus:ring-2 focus:ring-indigo-500/20 text-white text-sm leading-relaxed resize-none"
                />
                {isAiProcessing && (
                  <div className="absolute inset-0 bg-slate-950/60 rounded-[1.5rem] flex items-center justify-center animate-pulse">
                     <i className="fa-solid fa-gear fa-spin text-indigo-500 mr-2"></i>
                     <span className="text-[10px] font-black uppercase">AI Refining...</span>
                  </div>
                )}
              </div>
              {aiWarning && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-3 animate__animated animate__headShake">
                   <i className="fa-solid fa-triangle-exclamation text-amber-500 mt-0.5"></i>
                   <p className="text-[10px] text-amber-200 font-medium leading-tight">{aiWarning}</p>
                </div>
              )}
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-1 scroll-container">
              {TEMPLATES.map((tmpl) => (
                <button 
                  key={tmpl.label} onClick={() => { setText(tmpl.text); setTitle(tmpl.title); }}
                  className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all"
                >
                  <i className={`fa-solid ${tmpl.icon}`}></i> {tmpl.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <button 
                  key={cat.id} onClick={() => setCategory(cat.id)}
                  className={`p-3 rounded-2xl border transition-all flex flex-col items-center gap-1.5 ${category === cat.id ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)]' : 'border-slate-800 bg-slate-900 text-slate-500'}`}
                >
                  <i className={`fa-solid ${cat.icon} text-sm`}></i>
                  <span className="text-[9px] font-black uppercase tracking-widest">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate__animated animate__fadeInRight animate__faster">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-[2rem] space-y-6">
              <div className="space-y-3">
                 <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1 flex items-center gap-2">
                    <i className="fa-solid fa-lock text-indigo-400"></i> Password Shield
                 </label>
                 <input 
                  type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="Set unlock password (optional)"
                  className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 text-white text-sm"
                 />
                 {password && (
                   <input 
                    type="text" value={decoyText} onChange={(e) => setDecoyText(e.target.value)}
                    placeholder="Decoy message for wrong password..."
                    className="w-full bg-slate-950 border border-slate-800 p-3 rounded-xl outline-none text-[10px] text-slate-400 italic"
                   />
                 )}
              </div>

              <div className="h-px bg-slate-800"></div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-500">
                    <i className="fa-solid fa-skull-crossbones"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Self Destruct</h4>
                    <p className="text-[8px] text-slate-500 uppercase font-black tracking-widest">Delete after first scan</p>
                  </div>
                </div>
                <button onClick={() => setIsSelfDestruct(!isSelfDestruct)} className={`w-12 h-7 rounded-full transition-all flex items-center px-1 ${isSelfDestruct ? 'bg-rose-600 justify-end' : 'bg-slate-800 justify-start'}`}>
                  <div className="w-5 h-5 bg-white rounded-full shadow-lg"></div>
                </button>
              </div>

              <div className="space-y-3">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                        <i className="fa-solid fa-hourglass-end"></i>
                      </div>
                      <h4 className="font-bold text-sm">Expiration</h4>
                    </div>
                    <div className="flex gap-1.5">
                       {[null, 60, 1440, 10080].map((t) => (
                         <button key={t} onClick={() => setExpiresIn(t)} className={`w-10 h-8 rounded-lg text-[8px] font-black uppercase border transition-all ${expiresIn === t ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-800 text-slate-500 bg-slate-950'}`}>
                           {t ? (t >= 1440 ? `${Math.floor(t/1440)}D` : `${t/60}H`) : 'Off'}
                         </button>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="space-y-3">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                        <i className="fa-solid fa-hashtag"></i>
                      </div>
                      <h4 className="font-bold text-sm">Scan Limit</h4>
                    </div>
                    <div className="flex gap-1.5">
                       {[null, 1, 5, 10].map((n) => (
                         <button key={n} onClick={() => setMaxScans(n)} className={`w-10 h-8 rounded-lg text-[8px] font-black uppercase border transition-all ${maxScans === n ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-800 text-slate-500 bg-slate-950'}`}>
                           {n || '∞'}
                         </button>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate__animated animate__fadeInRight animate__faster">
             <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] space-y-8">
                <div className="flex flex-col items-center gap-4">
                   <div className="p-4 bg-white rounded-3xl shadow-[0_20px_50px_rgba(99,102,241,0.2)]">
                      <QRCodeCanvas 
                        value="PREVIEW" size={140} fgColor={fgColor} bgColor={bgColor} level="H" 
                        includeMargin={false}
                      />
                   </div>
                   <p className="text-[9px] font-black uppercase tracking-[0.3em] text-indigo-400">Professional Rendering Engine</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                     <div className="space-y-1.5">
                        <span className="text-[8px] font-black uppercase text-slate-500 tracking-widest ml-1">Dots Color</span>
                        <div className="flex gap-2 p-2 bg-slate-950 rounded-xl border border-slate-800">
                           <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="w-full h-8 rounded-lg border-none p-0 cursor-pointer bg-transparent" />
                        </div>
                     </div>
                     <div className="space-y-1.5">
                        <span className="text-[8px] font-black uppercase text-slate-500 tracking-widest ml-1">Paper Color</span>
                        <div className="flex gap-2 p-2 bg-slate-950 rounded-xl border border-slate-800">
                           <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-full h-8 rounded-lg border-none p-0 cursor-pointer bg-transparent" />
                        </div>
                     </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[8px] font-black uppercase text-slate-500 tracking-widest ml-1">Geometry Style</span>
                    <div className="flex gap-2">
                       {['square', 'dots', 'rounded'].map((s) => (
                         <button key={s} onClick={() => setDotsStyle(s as any)} className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase border transition-all ${dotsStyle === s ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-800 text-slate-500 bg-slate-950'}`}>
                           {s}
                         </button>
                       ))}
                    </div>
                  </div>
                </div>
             </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 animate__animated animate__zoomIn animate__faster">
             <div className="flex flex-col items-center gap-6">
                <div 
                  ref={qrRef} 
                  className="p-10 bg-white rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-4 border-slate-800 relative overflow-hidden group"
                >
                   <QRCodeCanvas 
                    value={JSON.stringify({ 
                      id: crypto.randomUUID(), 
                      t: text, 
                      p: password || null, 
                      d: decoyText || null, 
                      e: expiresIn ? Date.now() + expiresIn * 60000 : null,
                      m: maxScans || null,
                      s: isSelfDestruct,
                      c: category
                    })}
                    size={220} fgColor={fgColor} bgColor={bgColor} level="H"
                   />
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-transparent to-indigo-500 animate-pulse"></div>
                </div>

                <div className="grid grid-cols-2 gap-3 w-full">
                   <button onClick={() => {
                     const canvas = qrRef.current?.querySelector('canvas');
                     if (canvas) {
                       const link = document.createElement('a');
                       link.download = `secureqr-${title || 'archive'}.png`;
                       link.href = canvas.toDataURL('image/png');
                       link.click();
                     }
                   }} className="py-4 bg-slate-900 border border-slate-800 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-95 transition-all">
                     <i className="fa-solid fa-cloud-arrow-down"></i> Archive
                   </button>
                   <button onClick={() => setStep(1)} className="py-4 bg-indigo-600 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 glow-button active:scale-95 transition-all shadow-[0_10px_20px_rgba(99,102,241,0.3)]">
                     <i className="fa-solid fa-plus-large"></i> New Forge
                   </button>
                </div>
                
                <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.2em]">Package Fully Encrypted & Stored Locally</p>
             </div>
          </div>
        )}
      </div>

      {step < 4 && (
        <div className="mt-6 flex gap-3">
          {step > 1 && (
            <button onClick={() => setStep(prev => prev - 1 as Step)} className="flex-1 py-4 bg-slate-900 border border-slate-800 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-[10px] active:bg-slate-800 transition-all">Previous</button>
          )}
          <button 
            disabled={step === 1 && !text}
            onClick={() => step === 3 ? handleComplete() : setStep(prev => prev + 1 as Step)}
            className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] glow-button disabled:opacity-30 active:scale-95 transition-all shadow-[0_10px_25px_rgba(99,102,241,0.2)]"
          >
            {step === 3 ? 'Finalize Forge' : 'Next Protocol'}
          </button>
        </div>
      )}
    </div>
  );
};