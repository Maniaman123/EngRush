import React from 'react';
import { Link } from 'react-router-dom';
import { useQuizContext } from '../context/QuizContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import {
  Image,
  Headphones,
  Zap,
  Flame,
  Award,
  Sparkles,
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  Volume2
} from 'lucide-react';
import { motion } from 'framer-motion';

export function Home() {
  const { xp, streak, currentLevel, correctAnswers, totalAnswered } = useQuizContext();
  const nextLevelXp = currentLevel * 200;
  const currentLevelProgress = ((xp % 200) / 200) * 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12 space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900/40 via-indigo-950/60 to-slate-900 border border-blue-500/20 p-8 sm:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>EngRush Training Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
            Master English with <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">EngRush</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Boost your vocabulary retention and sharp listening comprehension through rapid visual quizzes, interactive speech synthesis, and gamified challenges on EngRush.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/picture-rush">
              <Button size="lg" variant="primary" icon={ArrowRight}>
                Start Picture Rush
              </Button>
            </Link>
            <Link to="/listening">
              <Button size="lg" variant="secondary" icon={Headphones}>
                Listening Lab
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Gamification Dashboard Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Level Progression */}
        <Card hoverEffect className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Award className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300">
              Rank {currentLevel}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-white">Level {currentLevel}</h3>
            <p className="text-xs text-slate-400 mt-1">Level {currentLevel + 1} unlocks at {nextLevelXp} XP</p>
          </div>
          <ProgressBar progress={currentLevelProgress} max={100} label="Level Progress" color="purple" />
        </Card>

        {/* Practice Streak */}
        <Card hoverEffect className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Flame className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300">
              Active Streak
            </span>
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-white">{streak} Days Streak</h3>
            <p className="text-xs text-slate-400 mt-1">Practice daily to multiply your XP gains!</p>
          </div>
          <div className="flex items-center gap-1.5 pt-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div
                key={i}
                className={`flex-1 py-1.5 rounded-lg text-center text-xs font-bold ${
                  i < (streak % 7 || 3)
                    ? 'bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/30'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </Card>

        {/* Total XP & Accuracy */}
        <Card hoverEffect className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300">
              {xp} Total XP
            </span>
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-white">Quiz Accuracy</h3>
            <p className="text-xs text-slate-400 mt-1">
              {totalAnswered > 0 ? `${correctAnswers} / ${totalAnswered} Correct Answers` : 'Take your first quiz!'}
            </p>
          </div>
          <ProgressBar
            progress={totalAnswered > 0 ? (correctAnswers / totalAnswered) * 100 : 0}
            max={100}
            label="Overall Accuracy"
            color="emerald"
          />
        </Card>
      </section>

      {/* Game Modes Selection */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-display font-bold text-white">Choose Your Training Arena</h2>
            <p className="text-sm text-slate-400">Select a game mode to train vocabulary and listening speed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mode 1: Picture Rush */}
          <Link to="/picture-rush" className="group block">
            <Card hoverEffect glow className="h-full space-y-6 border border-slate-800 group-hover:border-blue-500/40">
              <div className="relative h-48 rounded-xl overflow-hidden bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                  alt="Picture Rush Mode"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="px-3 py-1 rounded-lg bg-blue-600/90 text-white text-xs font-bold flex items-center gap-1.5">
                    <Image className="w-3.5 h-3.5" /> Picture Rush
                  </span>
                  <span className="text-xs font-semibold text-blue-300">5 Challenges</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  Visual Vocabulary Sprint
                </h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Identify actions, nouns, and verbs from high-res real-world imagery under time pressure.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 text-sm font-semibold text-blue-400">
                <span>Play Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>

          {/* Mode 2: Listening Lab */}
          <Link to="/listening" className="group block">
            <Card hoverEffect glow className="h-full space-y-6 border border-slate-800 group-hover:border-indigo-500/40">
              <div className="relative h-48 rounded-xl overflow-hidden bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80"
                  alt="Listening Lab Mode"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="px-3 py-1 rounded-lg bg-indigo-600/90 text-white text-xs font-bold flex items-center gap-1.5">
                    <Headphones className="w-3.5 h-3.5" /> Listening Lab
                  </span>
                  <span className="text-xs font-semibold text-indigo-300">4 Audios</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  Acoustic Comprehension
                </h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Train your ears with native pronunciation synthesis, adjustable playback speeds, and context quizzes.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 text-sm font-semibold text-indigo-400">
                <span>Start Listening</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
