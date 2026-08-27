import React, { useState } from 'react';
import { useSpeech } from '../hooks/useSpeech';
import { Volume2, VolumeX, Play, Square, Gauge } from 'lucide-react';
import { motion } from 'framer-motion';

export function AudioPlayer({ text, autoPlay = false, className = '' }) {
  const { speak, stop, isSpeaking, supported } = useSpeech();
  const [speed, setSpeed] = useState(0.9);

  const toggleSpeed = () => {
    setSpeed((prev) => (prev === 0.9 ? 0.75 : prev === 0.75 ? 1.1 : 0.9));
  };

  const handlePlay = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text, { rate: speed });
    }
  };

  React.useEffect(() => {
    if (autoPlay && text) {
      const timer = setTimeout(() => {
        speak(text, { rate: speed });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [text, autoPlay]);

  if (!supported) {
    return (
      <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 text-xs text-amber-400 flex items-center gap-2">
        <VolumeX className="w-4 h-4" />
        <span>Speech synthesis is not supported on this browser.</span>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-inner ${className}`}>
      <div className="flex items-center gap-3">
        {/* Play / Stop Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePlay}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
            isSpeaking
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30 ring-4 ring-rose-500/20'
              : 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40'
          }`}
          aria-label={isSpeaking ? 'Stop audio' : 'Play audio'}
        >
          {isSpeaking ? (
            <Square className="w-5 h-5 fill-white" />
          ) : (
            <Play className="w-5 h-5 fill-white ml-0.5" />
          )}
        </motion.button>

        {/* Status text & Animated Soundwaves */}
        <div>
          <div className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-blue-400" />
            <span>{isSpeaking ? 'Listening...' : 'Click to Listen'}</span>
          </div>
          <div className="flex items-center gap-1 mt-1 h-3">
            {[0.4, 0.8, 0.5, 0.9, 0.6, 0.3, 0.7].map((height, i) => (
              <motion.div
                key={i}
                animate={
                  isSpeaking
                    ? {
                        scaleY: [height, 1, 0.2, height],
                      }
                    : { scaleY: 0.2 }
                }
                transition={
                  isSpeaking
                    ? {
                        duration: 0.6,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        delay: i * 0.08,
                      }
                    : { duration: 0.2 }
                }
                className="w-1 bg-gradient-to-t from-blue-500 to-indigo-400 rounded-full h-full origin-bottom"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Speed control toggle */}
      <button
        onClick={toggleSpeed}
        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-slate-700/60"
        title="Adjust pronunciation speed"
      >
        <Gauge className="w-3.5 h-3.5 text-blue-400" />
        <span>{speed === 0.75 ? '0.75x (Slow)' : speed === 1.1 ? '1.1x (Fast)' : '1.0x (Normal)'}</span>
      </button>
    </div>
  );
}

export default AudioPlayer;
