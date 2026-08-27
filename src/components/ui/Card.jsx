import React from 'react';
import { motion } from 'framer-motion';

export function Card({
  children,
  className = '',
  hoverEffect = false,
  glow = false,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hoverEffect ? { y: -4, transition: { duration: 0.2 } } : {}}
      className={`rounded-2xl p-6 transition-all duration-300 ${
        glow ? 'ring-1 ring-blue-500/30 shadow-2xl shadow-blue-500/10' : ''
      } glass-panel ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Card;
