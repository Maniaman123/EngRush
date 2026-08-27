import React from 'react';
import { useNavigate } from 'react-router-dom';
import { pictureRushData } from '../data/pictureRushData';
import { useQuiz } from '../hooks/useQuiz';
import { QuizCard } from '../components/QuizCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function PictureRush() {
  const navigate = useNavigate();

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
    questions: pictureRushData,
    timePerQuestion: 20,
    onComplete: (summary) => {
      navigate('/result', { state: { ...summary, mode: 'Picture Rush' } });
    },
  });

  if (!currentQuestion) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Top Navigation & Progress Bar */}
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
            label={`Challenge ${currentIndex + 1} of ${pictureRushData.length}`}
            color="brand"
          />
        </div>
      </div>

      {/* Picture Display Card */}
      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative rounded-3xl overflow-hidden glass-panel border border-slate-800 shadow-2xl group"
      >
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
          <img
            src={currentQuestion.imageUrl}
            alt={currentQuestion.word}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />

          {/* Category Pill */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700 text-xs font-bold text-blue-400 flex items-center gap-1.5 shadow-lg">
              <Sparkles className="w-3.5 h-3.5" />
              {currentQuestion.category}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Quiz Card */}
      <QuizCard
        question={currentQuestion.question}
        options={currentQuestion.options}
        selectedAnswer={selectedAnswer}
        isAnswerSubmitted={isAnswerSubmitted}
        onSelectOption={(optionText) => submitAnswer(optionText)}
        onNext={nextQuestion}
        isLastQuestion={isLastQuestion}
        timeLeft={timeLeft}
        hint={currentQuestion.hint}
        explanation={currentQuestion.example ? `"${currentQuestion.example}"` : ''}
        partOfSpeech={currentQuestion.partOfSpeech}
        phonetic={currentQuestion.phonetic}
        audioText={currentQuestion.word}
      />
    </div>
  );
}

export default PictureRush;
