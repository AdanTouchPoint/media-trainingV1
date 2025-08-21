'use client';

import { useEffect, useState } from 'react';

interface TimerProps {
  initialTime: number;
  onTimeUp: () => void;
  warningTime?: number;
}

export default function Timer({ initialTime, onTimeUp, warningTime = 120 }: TimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onTimeUp]);

  useEffect(() => {
    if (timeRemaining <= warningTime) {
      setIsWarning(true);
    }
  }, [timeRemaining, warningTime]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <div
      className={`font-mono text-4xl font-bold px-8 py-4 rounded-2xl ${
        isWarning ? 'timer-critical' : 'bg-gray-800'
      }`}
    >
      {minutes}:{seconds.toString().padStart(2, '0')}
    </div>
  );
}
