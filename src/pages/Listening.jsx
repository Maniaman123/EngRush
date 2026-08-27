import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listeningData } from '../data/listeningData';
import { useQuiz } from '../hooks/useQuiz';
import { AudioPlayer } from '../components/AudioPlayer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, FileText, Headphones } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Listening() {
  const navigate = useNavigate();
  const [showTranscript, setShowTranscript] = useState(false);

  const {
    currentIndex,
    currentQuestion,
    selectedAnswer,
    isAnswerSubmitted,
    timeLeft,
    isLastQuestion,
    progressPercent,
    submitAnswer,
    nextQuestion,
  } = useQuiz({
    questions: listeningData,
    timePerQuestion: 25,
    onComplete: (summary) => {
      navigate('/result', { state: { ...summary, mode: 'Listening Lab' } });
    },
  });

  if (!currentQuestion) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header Navigation & Progress */}
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/')}
          icon={ArrowLeft}
        >
          Back
        </Button>
        <div className="flex-1 max-w-md">
          <ProgressBar
            progress={progressPercent}
            max={100}
            label={`Audio ${currentIndex + 1} of ${listeningData.length}`}
            color="indigo"
          />
        </div>
      </div>

      {/* Audio Player Card */}
      <Card glow className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Audio Listening Prompt</h2>
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                {currentQuestion.level} Level
              </span>
            </div>
          </div>
          {timeLeft !== undefined && (
            <div className="px-3 py-1 rounded-xl bg-slate-800 text-xs font-mono font-bold text-slate-300 border border-slate-700">
              {timeLeft}s
            </div>
          )}
        </div>

        <AudioPlayer key={currentQuestion.id} text={currentQuestion.audioText} autoPlay />

        {/* Transcript toggle */}
        <div className="pt-2">
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="text-xs text-slate-400 hover:text-slate-200 font-semibold flex items-center gap-1.5 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{showTranscript ? 'Hide Audio Transcript' : 'View Audio Transcript'}</span>
          </button>
          <AnimatePresence>
            {showTranscript && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 italic leading-relaxed"
              >
                "{currentQuestion.transcript}"
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>

      {/* Comprehension Question Card */}
      <Card className="space-y-6">
        <h3 className="text-xl font-display font-bold text-white leading-snug">
          {currentQuestion.question}
        </h3>

        {/* Multiple choice options */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswer === option.text;
            const isCorrect = option.text === currentQuestion.correctAnswer;

            let buttonStyle = 'bg-slate-800/70 hover:bg-slate-800 border-slate-700 text-slate-200';

            if (isAnswerSubmitted) {
              if (isCorrect) {
                buttonStyle = 'bg-emerald-600/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/30';
              } else if (isSelected && !isCorrect) {
                buttonStyle = 'bg-rose-600/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/30';
              } else {
                buttonStyle = 'opacity-40 bg-slate-900 border-slate-800 text-slate-400';
              }
            } else if (isSelected) {
              buttonStyle = 'bg-indigo-600/20 border-indigo-500 text-indigo-300 ring-2 ring-indigo-500/30';
            }

            return (
              <motion.button
                key={option.id || idx}
                whileHover={!isAnswerSubmitted ? { scale: 1.01, x: 2 } : {}}
                whileTap={!isAnswerSubmitted ? { scale: 0.99 } : {}}
                onClick={() => !isAnswerSubmitted && submitAnswer(option.text)}
                disabled={isAnswerSubmitted}
                className={`w-full p-4 rounded-xl border text-left font-medium flex items-center justify-between transition-all duration-200 ${buttonStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs font-bold flex items-center justify-center text-slate-400 shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm font-semibold">{option.text}</span>
                </div>
                {isAnswerSubmitted && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
                {isAnswerSubmitted && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Explanation & Next action */}
        {isAnswerSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-4 border-t border-slate-800 space-y-4"
          >
            {currentQuestion.explanation && (
              <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-sm text-indigo-200">
                <span className="font-bold text-indigo-300">Analysis: </span>
                {currentQuestion.explanation}
              </div>
            )}

            <div className="flex justify-end">
              <Button
                onClick={() => {
                  setShowTranscript(false);
                  nextQuestion();
                }}
                variant="primary"
                size="lg"
                icon={ArrowRight}
              >
                {isLastQuestion ? 'View Results' : 'Next Audio Question'}
              </Button>
            </div>
          </motion.div>
        )}
      </Card>
    </div>
  );
}

export default Listening;
