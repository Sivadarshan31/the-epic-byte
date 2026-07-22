import React from 'react';
import { motion } from 'framer-motion';

export const LoadingSpinner = ({ fullScreen = false, label = 'Loading CareerAgent AI...' }) => {
  const spinnerContent = (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        className="w-12 h-12 rounded-full border-4 border-brand-500/20 border-t-brand-500 border-r-purple-500"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      {label && <p className="text-slate-400 text-sm font-medium animate-pulse">{label}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50">
        {spinnerContent}
      </div>
    );
  }

  return <div className="p-8 flex items-center justify-center">{spinnerContent}</div>;
};

export default LoadingSpinner;
