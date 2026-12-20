import React from 'react';

export default function Badge({ 
  children, 
  variant = 'cyan', 
  size = 'md',
  dot = false,
  className = '' 
}) {
  const variantStyles = {
    cyan: 'bg-cyan-950/40 text-cyan-400 border-cyan-800/60 shadow-[0_0_12px_rgba(0,242,254,0.15)]',
    teal: 'bg-teal-950/40 text-teal-400 border-teal-800/60 shadow-[0_0_12px_rgba(20,184,166,0.15)]',
    emerald: 'bg-emerald-950/40 text-emerald-400 border-emerald-800/60 shadow-[0_0_12px_rgba(16,185,129,0.15)]',
    amber: 'bg-amber-950/40 text-amber-400 border-amber-800/60',
    purple: 'bg-purple-950/40 text-purple-400 border-purple-800/60',
    slate: 'bg-slate-900/60 text-slate-400 border-slate-700/60'
  };

  const dotStyles = {
    cyan: 'bg-cyan-400',
    teal: 'bg-teal-400',
    emerald: 'bg-emerald-400',
    amber: 'bg-amber-400',
    purple: 'bg-purple-400',
    slate: 'bg-slate-400'
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-xs px-3 py-1 font-medium',
    lg: 'text-sm px-3.5 py-1.5 font-medium'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm transition-all duration-200 ${variantStyles[variant] || variantStyles.cyan} ${sizeStyles[size]} ${className}`}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${dotStyles[variant] || dotStyles.cyan}`} />
      )}
      {children}
    </span>
  );
}
