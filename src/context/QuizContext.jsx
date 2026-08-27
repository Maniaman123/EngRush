import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundEffects } from '../utils/soundHelper';

const QuizContext = createContext();

export function QuizProvider({ children }) {
  const [xp, setXp] = useState(() => {
    const saved = localStorage.getItem('engrush_xp') || localStorage.getItem('quiz_xp');
    return saved ? parseInt(saved, 10) : 120;
  });

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('engrush_streak') || localStorage.getItem('quiz_streak');
    return saved ? parseInt(saved, 10) : 3;
  });

  const [score, setScore] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(() => {
    const saved = localStorage.getItem('engrush_level') || localStorage.getItem('quiz_level');
    return saved ? parseInt(saved, 10) : 1;
  });

  const [totalAnswered, setTotalAnswered] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [lastQuizResult, setLastQuizResult] = useState(null);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('engrush_xp', xp.toString());
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('engrush_streak', streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('engrush_level', currentLevel.toString());
  }, [currentLevel]);

  const addXp = (amount) => {
    setXp((prev) => {
      const nextXp = prev + amount;
      // Calculate level up threshold (e.g. 200 XP per level)
      const calculatedLevel = Math.floor(nextXp / 200) + 1;
      if (calculatedLevel > currentLevel) {
        setCurrentLevel(calculatedLevel);
        soundEffects.playLevelUp();
      }
      return nextXp;
    });
  };

  const updateStreak = (increment = true) => {
    setStreak((prev) => {
      if (increment) return prev + 1;
      return 1;
    });
  };

  const recordAnswer = (isCorrect, xpAward = 20) => {
    setTotalAnswered((prev) => prev + 1);
    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1);
      setScore((prev) => prev + 10);
      addXp(xpAward);
      soundEffects.playCorrect();
    } else {
      soundEffects.playWrong();
    }
  };

  const resetCurrentQuiz = () => {
    setScore(0);
    setTotalAnswered(0);
    setCorrectAnswers(0);
  };

  const saveQuizSummary = (summary) => {
    setLastQuizResult(summary);
  };

  const value = {
    xp,
    streak,
    score,
    currentLevel,
    totalAnswered,
    correctAnswers,
    lastQuizResult,
    addXp,
    updateStreak,
    recordAnswer,
    resetCurrentQuiz,
    saveQuizSummary,
    setScore,
    setCurrentLevel
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuizContext() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuizContext must be used within a QuizProvider');
  }
  return context;
}
