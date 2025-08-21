'use client';

import { motion } from 'framer-motion';
import { useSimulation } from './context/SimulationContext';
import CrisisStep from './components/Crisis/CrisisStep';
import StepNavigation from './components/Layout/StepNavigation';
import DecisionStep from './components/Decision/DecisionStep';
import ResultsView from './components/Results/ResultsView';
import { crisisSteps } from './lib/crisisData';

export default function Home() {
  const { state, startSimulation } = useSimulation();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {!state.started ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              🚨 CRISIS TOUCHPOINT
            </h1>
            <p className="text-xl text-gray-300 mb-8">Simulación Interactiva de Manejo de Crisis</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
          >
            <h2 className="text-2xl font-semibold mb-6 text-center">Bienvenido al Escenario de Crisis</h2>

            <div className="space-y-4 mb-8">
              <p className="text-gray-300 leading-relaxed">
                Estás a punto de experimentar una simulación realista de manejo de crisis empresarial.
                Como parte del equipo de TouchPoint, enfrentarás una serie de eventos inesperados que pondrán
                a prueba tus habilidades de toma de decisiones bajo presión.
              </p>

              <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-400 mb-2">📋 Instrucciones:</h3>
                <ul className="text-sm text-yellow-200 space-y-1">
                  <li>Lee cuidadosamente cada situación que se presente</li>
                  <li>Analiza el impacto de tus decisiones</li>
                  <li>Maneja el tiempo eficientemente</li>
                  <li>Prioriza la seguridad del equipo</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={startSimulation}
                className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 
                         px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
              >
                🚀 Iniciar Simulación
              </motion.button>
            </div>
          </motion.div>
        </>
      ) : state.isComplete ? (
        <ResultsView />
      ) : state.currentStep >= crisisSteps.length ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <DecisionStep />
        </motion.div>
      ) : (
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CrisisStep step={crisisSteps[state.currentStep]} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <StepNavigation />
          </motion.div>
        </div>
      )}
    </div>
  );
}
