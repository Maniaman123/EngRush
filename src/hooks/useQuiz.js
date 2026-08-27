import { useState, useEffect, useCallback } from 'react';
import { useQuizContext } from '../context/QuizContext';

export function useQuiz({ questions = [], timePerQuestion = 15, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timePerQuestion);
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [quizHistory, setQuizHistory] = useState([]);

  const { recordAnswer, saveQuizSummary } = useQuizContext();

  const currentQuestion = questions[currentIndex] || null;
  const isLastQuestion = currentIndex >= questions.length - 1;
  const progressPercent = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  // Question countdown timer
  useEffect(() => {
    if (!isTimerActive || isAnswerSubmitted || !currentQuestion) return;

    if (timeLeft <= 0) {
      handleTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isTimerActive, isAnswerSubmitted, currentQuestion]);

  // Reset timer on question change
  useEffect(() => {
    setTimeLeft(timePerQuestion);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setIsTimerActive(true);
  }, [currentIndex, timePerQuestion]);

  const handleTimeout = useCallback(() => {
    setIsAnswerSubmitted(true);
    setIsTimerActive(false);
    recordAnswer(false, 0);

    setQuizHistory((prev) => [
      ...prev,
      {
        questionId: currentQuestion?.id,
        userAnswer: 'TIME_OUT',
        correctAnswer: currentQuestion?.correctAnswer,
        isCorrect: false,
      },
    ]);
  }, [currentQuestion, recordAnswer]);

  const submitAnswer = useCallback(
    (answer) => {
      if (isAnswerSubmitted || !currentQuestion) return;

      setSelectedAnswer(answer);
      setIsAnswerSubmitted(true);
      setIsTimerActive(false);

      const isCorrect =
        typeof answer === 'string'
          ? answer.trim().toLowerCase() === currentQuestion.correctAnswer.trim().toLowerCase()
          : answer === currentQuestion.correctIndex;

      recordAnswer(isCorrect, currentQuestion.xp || 20);

      setQuizHistory((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          userAnswer: answer,
          correctAnswer: currentQuestion.correctAnswer,
          isCorrect,
        },
      ]);
    },
    [currentQuestion, isAnswerSubmitted, recordAnswer]
  );

  const nextQuestion = useCallback(() => {
    if (isLastQuestion) {
      const correctCount = quizHistory.filter((h) => h.isCorrect).length;
      const summary = {
        totalQuestions: questions.length,
        correctCount,
        history: quizHistory,
        accuracy: Math.round((correctCount / questions.length) * 100),
      };
      saveQuizSummary(summary);
      if (onComplete) {
        onComplete(summary);
      }
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [isLastQuestion, questions.length, quizHistory, saveQuizSummary, onComplete]);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setTimeLeft(timePerQuestion);
    setIsTimerActive(true);
    setQuizHistory([]);
  }, [timePerQuestion]);

  return {
    currentIndex,
    currentQuestion,
    selectedAnswer,
    isAnswerSubmitted,
    timeLeft,
    isLastQuestion,
    progressPercent,
    quizHistory,
    submitAnswer,
    nextQuestion,
    restart,
  };
}
