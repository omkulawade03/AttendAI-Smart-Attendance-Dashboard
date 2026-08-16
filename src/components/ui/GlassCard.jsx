import React from 'react';

export const GlassCard = ({ children, className = '', hover = true, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`glass-panel rounded-2xl p-6 transition-all duration-300 ${
        hover ? 'hover:border-primary/40 hover:shadow-glow hover:-translate-y-1' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};