import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useQuizContext } from '../context/QuizContext';
import { Zap, Flame, Compass, Headphones, Image, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export function Navbar() {
  const { xp, streak, currentLevel } = useQuizContext();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Compass },
    { path: '/picture-rush', label: 'Picture Rush', icon: Image },
    { path: '/listening', label: 'Listening Lab', icon: Headphones },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-800/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <div className="font-display font-black text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Eng<span className="text-blue-400">Rush</span>
            </div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400 -mt-1">
              English Master
            </div>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-indigo-600/80 rounded-xl shadow-md -z-10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Stats Badges (XP, Streak, Level) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Level Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-bold">
            <Award className="w-4 h-4 text-purple-400" />
            <span>Lvl {currentLevel}</span>
          </div>

          {/* Daily Streak */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold"
            title="Daily Practice Streak"
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
            <span>{streak} Days</span>
          </motion.div>

          {/* XP Counter */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-extrabold shadow-sm"
            title="Total Experience Points"
          >
            <Zap className="w-4 h-4 text-blue-400 fill-blue-400" />
            <span>{xp} XP</span>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
