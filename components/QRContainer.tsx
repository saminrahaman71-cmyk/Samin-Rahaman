
import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

interface QRContainerProps {
  qrRef: React.RefObject<HTMLDivElement>;
  value: string;
}

export const QRContainer: React.FC<QRContainerProps> = ({ qrRef, value }) => {
  return (
    <div 
      ref={qrRef} 
      className="p-10 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-[2.5rem] shadow-xl shadow-slate-100 dark:shadow-none flex flex-col items-center justify-center transition-all group"
    >
      <div className="bg-slate-50 dark:bg-slate-900 px-3 py-1 rounded-full mb-6 text-[9px] uppercase tracking-widest text-slate-400 font-black border border-slate-100 dark:border-slate-700">
        Secure Encoding
      </div>
      <div className="p-4 bg-white rounded-2xl shadow-inner border border-slate-50">
        <QRCodeCanvas
          value={value}
          size={180}
          level="H"
          includeMargin={false}
          className="rounded-lg"
        />
      </div>
      <div className="mt-6 text-center">
        <p className="text-slate-400 dark:text-slate-500 text-[10px] font-bold uppercase tracking-tighter max-w-[180px] truncate">
          Length: {value.length} characters
        </p>
      </div>
    </div>
  );
};
