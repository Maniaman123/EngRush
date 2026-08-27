import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Trophy, Zap, RotateCcw, Home as HomeIcon, CheckCircle, XCircle, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    totalQuestions = 5,
    correctCount = 4,
    accuracy = 80,
    history = [],
    mode = 'Quiz Challenge',
  } = location.state || {};

  const xpEarned = correctCount * 25;

  useEffect(() => {
    if (accuracy >= 60) {
      // Fire confetti celebration
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'],
      });
    }
  }, [accuracy]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      {/* Result Hero Card */}
      <Card glow className="text-center space-y-6 py-10 relative overflow-hidden">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 to-yellow-400 p-0.5 shadow-2xl shadow-amber-500/20"
        >
          <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
            <Trophy className="w-12 h-12 text-amber-400 animate-bounce-subtle" />
          </div>
        </motion.div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
            {mode} Completed
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-white">
            {accuracy >= 80 ? 'Outstanding Performance!' : accuracy >= 50 ? 'Great Job!' : 'Keep Practicing!'}
          </h1>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            You've completed this practice session. Check out your score summary and earned experience points below.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto pt-2">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-display font-black text-emerald-400">
              {accuracy}%
            </div>
            <div className="text-xs font-semibold text-slate-400 mt-1">Accuracy</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-display font-black text-white">
              {correctCount}/{totalQuestions}
            </div>
            <div className="text-xs font-semibold text-slate-400 mt-1">Score</div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-display font-black text-blue-400 flex items-center justify-center gap-1">
              <Zap className="w-5 h-5 fill-blue-400" />
              <span>+{xpEarned}</span>
            </div>
            <div className="text-xs font-semibold text-slate-400 mt-1">XP Earned</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Button
            onClick={() => navigate(mode === 'Listening Lab' ? '/listening' : '/picture-rush')}
            variant="primary"
            size="lg"
            icon={RotateCcw}
          >
            Play Again
          </Button>
          <Link to="/">
            <Button variant="secondary" size="lg" icon={HomeIcon}>
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </Card>

      {/* Answer History Breakdown */}
      {history.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-display font-bold text-slate-200">Answer Breakdown</h3>
          <div className="space-y-2.5">
            {history.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  {item.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                  <div>
                    <div className="text-sm font-semibold text-slate-200">
                      Challenge #{idx + 1}
                    </div>
                    <div className="text-xs text-slate-400">
                      Your answer:{' '}
                      <span className={item.isCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                        {item.userAnswer}
                      </span>
                    </div>
                  </div>
                </div>
                {!item.isCorrect && item.correctAnswer && (
                  <div className="text-xs text-right font-medium text-slate-400">
                    Correct: <span className="text-emerald-400">{item.correctAnswer}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Result;
