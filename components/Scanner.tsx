
import React, { useRef, useState } from 'react';
import jsQR from 'jsqr';

interface ScannerProps {
  onScanSuccess: (data: string) => void;
}

export const Scanner: React.FC<ScannerProps> = ({ onScanSuccess }) => {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) return;
        
        canvas.width = img.width;
        canvas.height = img.height;
        context.drawImage(img, 0, 0);
        
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);
        
        if (code) {
          onScanSuccess(code.data);
        } else {
          alert("No QR code found in this image. Make sure it's clear and centered.");
        }
        setLoading(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2.5rem] bg-slate-50/50 dark:bg-slate-900/50">
      <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-500 animate-pulse">
        <i className="fa-solid fa-cloud-arrow-up text-3xl"></i>
      </div>
      <div className="text-center space-y-2">
        <h3 className="font-bold text-slate-800 dark:text-white">Scan from Gallery</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">Upload a QR image to reveal its hidden contents securely.</p>
      </div>
      
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleFileUpload}
      />
      
      <button 
        onClick={() => fileInputRef.current?.click()}
        disabled={loading}
        className="w-full py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
      >
        {loading ? (
          <i className="fa-solid fa-circle-notch fa-spin"></i>
        ) : (
          <i className="fa-solid fa-images"></i>
        )}
        {loading ? 'Processing...' : 'Choose Image'}
      </button>
    </div>
  );
};
