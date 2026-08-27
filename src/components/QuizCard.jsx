import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { CheckCircle2, XCircle, HelpCircle, Clock, Volume2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpeech } from '../hooks/useSpeech';

export function QuizCard({
  question,
  options = [],
  selectedAnswer,
  isAnswerSubmitted,
  onSelectOption,
  onNext,
  isLastQuestion,
  timeLeft,
  hint,
  explanation,
  phonetic,
  partOfSpeech,
  audioText,
}) {
  const [showHint, setShowHint] = useState(false);
  const { speak, isSpeaking } = useSpeech();

  const handlePronounce = () => {
    if (audioText || question) {
      speak(audioText || question);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-2xl relative overflow-hidden" glow>
      {/* Header with Timer and Category Badge */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          {partOfSpeech && (
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              {partOfSpeech}
            </span>
          )}
          {phonetic && (
            <span className="text-slate-400 font-mono text-xs">{phonetic}</span>
          )}
        </div>

        {timeLeft !== undefined && (
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-xl font-mono text-xs font-bold transition-colors ${
              timeLeft <= 5
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse'
                : 'bg-slate-800 text-slate-300 border border-slate-700'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{timeLeft}s</span>
          </div>
        )}
      </div>

      {/* Main Question Display */}
      <div className="my-6">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-100 leading-snug">
            {question}
          </h2>
          {(audioText || question) && (
            <button
              onClick={handlePronounce}
              className={`p-2.5 rounded-xl transition-all shrink-0 ${
                isSpeaking
                  ? 'bg-blue-500 text-white animate-pulse'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white'
              }`}
              title="Pronounce question"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Options List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
        {options.map((option, idx) => {
          const optionText = typeof option === 'string' ? option : option.label || option.text;
          const isSelected = selectedAnswer === optionText || selectedAnswer === idx;
          const isCorrect = typeof option === 'object' && option.isCorrect;

          let buttonStyle = 'bg-slate-800/70 hover:bg-slate-800 border-slate-700/80 text-slate-200';

          if (isAnswerSubmitted) {
            if (isCorrect || (typeof option === 'string' && option === question.correctAnswer)) {
              buttonStyle = 'bg-emerald-600/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/30';
            } else if (isSelected && !isCorrect) {
              buttonStyle = 'bg-rose-600/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/30';
            } else {
              buttonStyle = 'opacity-40 bg-slate-900 border-slate-800 text-slate-400';
            }
          } else if (isSelected) {
            buttonStyle = 'bg-blue-600/20 border-blue-500 text-blue-300 ring-2 ring-blue-500/30';
          }

          return (
            <motion.button
              key={idx}
              whileHover={!isAnswerSubmitted ? { scale: 1.02, x: 2 } : {}}
              whileTap={!isAnswerSubmitted ? { scale: 0.98 } : {}}
              onClick={() => !isAnswerSubmitted && onSelectOption(optionText, idx)}
              disabled={isAnswerSubmitted}
              className={`p-4 rounded-xl border text-left font-medium flex items-center justify-between transition-all duration-200 ${buttonStyle}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs font-bold flex items-center justify-center text-slate-400">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm font-semibold">{optionText}</span>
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

      {/* Hint & Feedback Section */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        {hint && (
          <div>
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-amber-400/90 hover:text-amber-300 font-semibold flex items-center gap-1.5 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
            </button>
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90"
                >
                  💡 {hint}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Explanation on submit */}
        {isAnswerSubmitted && explanation && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-sm text-blue-200"
          >
            <span className="font-bold text-blue-300">Explanation: </span>
            {explanation}
          </motion.div>
        )}

        {/* Next / Finish Button */}
        {isAnswerSubmitted && (
          <div className="flex justify-end pt-2">
            <Button
              onClick={onNext}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              icon={ArrowRight}
            >
              {isLastQuestion ? 'View Results' : 'Next Challenge'}
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}

export default QuizCard;
