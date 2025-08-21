'use client';

import { useSimulation } from '@/app/context/SimulationContext';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Timer from './Timer';
import DecisionForm from './DecisionForm';
import { INITIAL_TIME, WARNING_TIME } from '@/app/lib/constants';

export default function DecisionStep() {
  const { state, submitDecisions } = useSimulation();
  const [timeUsed, setTimeUsed] = useState(0);

  useEffect(() => {
    setTimeUsed(INITIAL_TIME - state.timeRemaining);
  }, [state.timeRemaining]);

  const handleTimeUp = () => {
    // Puedes implementar lógica adicional cuando se acabe el tiempo
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">
          Es momento de tomar decisiones
        </h2>
        <Timer
          initialTime={state.timeRemaining}
          onTimeUp={handleTimeUp}
          warningTime={WARNING_TIME}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <DecisionForm onSubmit={submitDecisions} timeUsed={timeUsed} />
      </motion.div>
    </div>
  );
}
