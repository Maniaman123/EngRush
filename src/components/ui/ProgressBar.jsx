import React from 'react';
import { motion } from 'framer-motion';

export function ProgressBar({
  progress = 0,
  max = 100,
  label = '',
  color = 'brand',
  showLabel = true,
  className = '',
}) {
  const percentage = Math.min(100, Math.max(0, (progress / max) * 100));

  const colorVariants = {
    brand: 'from-blue-600 to-indigo-500 shadow-blue-500/50',
    amber: 'from-amber-500 to-orange-500 shadow-amber-500/50',
    emerald: 'from-emerald-500 to-teal-400 shadow-emerald-500/50',
    rose: 'from-rose-500 to-red-500 shadow-rose-500/50',
    purple: 'from-purple-600 to-pink-500 shadow-purple-500/50',
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2 text-xs font-semibold text-slate-400">
          <span>{label || 'Progress'}</span>
          <span className="text-slate-200">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="w-full h-3 bg-slate-800/80 rounded-full overflow-hidden p-0.5 border border-slate-700/60 shadow-inner">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colorVariants[color] || colorVariants.brand} shadow-sm`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;
