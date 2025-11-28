import React, { useState, useEffect } from 'react';
import { Timer as TimerIcon, Play, Square } from 'lucide-react';
import { PracticeState } from '../types';

interface TimerProps {
  practiceState: PracticeState;
  onStateChange: (state: PracticeState) => void;
}

export const Timer: React.FC<TimerProps> = ({ practiceState, onStateChange }) => {
  const PREP_TIME = 60; // 1 minute
  const RECORD_TIME = 240; // 4 minutes

  // Initialize state based on props (lazy initialization)
  const [timeLeft, setTimeLeft] = useState(() => {
    if (practiceState === PracticeState.PREPARING) return PREP_TIME;
    if (practiceState === PracticeState.RECORDING) return RECORD_TIME;
    return 0;
  });

  // Sync Timer with PracticeState
  useEffect(() => {
    if (practiceState === PracticeState.PREPARING) {
      setTimeLeft(PREP_TIME);
    } else if (practiceState === PracticeState.RECORDING) {
      setTimeLeft(RECORD_TIME);
    } else {
      setTimeLeft(0);
    }
  }, [practiceState]);

  // Handle Countdown
  useEffect(() => {
    let interval: any;

    if (practiceState === PracticeState.PREPARING || practiceState === PracticeState.RECORDING) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Handle timer completion logic
            if (practiceState === PracticeState.PREPARING) {
              onStateChange(PracticeState.RECORDING);
            } else if (practiceState === PracticeState.RECORDING) {
              onStateChange(PracticeState.FINISHED);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [practiceState, onStateChange]);

  const startPrep = () => {
    onStateChange(PracticeState.PREPARING);
  };

  const startRecordingPhase = () => {
    onStateChange(PracticeState.RECORDING);
  };

  const stop = () => {
    onStateChange(PracticeState.IDLE);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStatusColor = () => {
    if (practiceState === PracticeState.PREPARING) return 'text-amber-600 bg-amber-50 border-amber-200';
    if (practiceState === PracticeState.RECORDING) return 'text-red-600 bg-red-50 border-red-200';
    return 'text-slate-600 bg-slate-50 border-slate-200';
  };

  const getStatusText = () => {
    if (practiceState === PracticeState.PREPARING) return 'Preparation Time';
    if (practiceState === PracticeState.RECORDING) return 'Speaking Time';
    if (practiceState === PracticeState.FINISHED) return 'Session Complete';
    return 'Ready to Start';
  };

  return (
    <div className={`flex flex-col items-center p-6 rounded-xl border-2 ${getStatusColor()} transition-colors duration-300`}>
      <div className="flex items-center gap-2 mb-2">
        <TimerIcon className="w-5 h-5" />
        <span className="font-semibold uppercase tracking-wider text-sm">{getStatusText()}</span>
      </div>
      
      <div className="text-6xl font-mono font-bold mb-6 tabular-nums">
        {formatTime(timeLeft)}
      </div>

      <div className="flex gap-4">
        {practiceState === PracticeState.IDLE || practiceState === PracticeState.FINISHED ? (
          <button
            onClick={startPrep}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all font-medium"
          >
            <Play className="w-5 h-5" />
            Start Session (1 min Prep)
          </button>
        ) : (
          <>
             {practiceState === PracticeState.PREPARING && (
                <button
                onClick={startRecordingPhase}
                className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition-all font-medium"
              >
                Start Speaking Now
              </button>
             )}
            <button
              onClick={stop}
              className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition-all font-medium"
            >
              <Square className="w-5 h-5" />
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
};