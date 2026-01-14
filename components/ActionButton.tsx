
import React from 'react';

interface ActionButtonProps {
  onClick: () => void;
  label: string;
  icon?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ 
  onClick, 
  label, 
  icon, 
  variant = 'primary',
  className = ''
}) => {
  const baseStyles = "flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-semibold transition-all active:scale-[0.98]";
  
  const variants = {
    primary: "bg-blue-600 text-white shadow-lg shadow-blue-100 hover:bg-blue-700",
    secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200"
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {icon && <i className={`fa-solid ${icon}`}></i>}
      {label}
    </button>
  );
};
