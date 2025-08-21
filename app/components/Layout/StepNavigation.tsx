'use client';

import { useSimulation } from '@/app/context/SimulationContext';
import { motion } from 'framer-motion';
import { crisisSteps } from '@/app/lib/crisisData';

export default function StepNavigation() {
  const { state, previousStep, nextStep } = useSimulation();
  const isDecisionStep = state.currentStep >= crisisSteps.length;
  const isLastStep = state.currentStep === crisisSteps.length - 1;
  const progress = isDecisionStep ? 100 : ((state.currentStep + 1) / crisisSteps.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <div className="text-sm text-gray-400">
          Paso {state.currentStep + 1} de {crisisSteps.length}
        </div>
        {!isDecisionStep && (
          <div className="text-sm font-mono bg-gray-800 px-4 py-2 rounded-lg">
            {crisisSteps[state.currentStep].time}
          </div>
        )}
      </div>

      <div className="w-full bg-gray-700 rounded-full h-2">
        <motion.div
          className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <div className="flex justify-between mt-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={previousStep}
          disabled={state.currentStep === 0}
          className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg font-medium 
                   transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Anterior
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextStep}
          disabled={state.isComplete}
          className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 
                   hover:to-orange-700 px-6 py-3 rounded-lg font-medium transition-all duration-300"
        >
          {isLastStep ? 'Finalizar →' : 'Siguiente →'}
        </motion.button>
      </div>
    </div>
  );
}
