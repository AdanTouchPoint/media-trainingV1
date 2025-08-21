'use client';

import { useSimulation } from '@/app/context/SimulationContext';
import { motion } from 'framer-motion';

const decisionImpactMap = {
  immediateAction: {
    evacuate: { impact: 'Positivo', description: 'La evacuación inmediata priorizó la seguridad del personal' },
    police: { impact: 'Positivo', description: 'La intervención policial ayudó a controlar la situación' },
    security: { impact: 'Neutro', description: 'Aumentar la seguridad fue una medida preventiva' },
    continue: { impact: 'Negativo', description: 'Continuar operaciones puso en riesgo al personal' }
  },
  teamComm: {
    transparent: { impact: 'Positivo', description: 'La transparencia ayudó a mantener la confianza del equipo' },
    partial: { impact: 'Neutro', description: 'La información limitada mantuvo el control sin causar pánico' },
    minimal: { impact: 'Negativo', description: 'La falta de comunicación generó incertidumbre' },
    silence: { impact: 'Negativo', description: 'El silencio causó confusión y desconfianza' }
  },
  clientAction: {
    cancel: { impact: 'Neutro', description: 'Cancelar eventos priorizó la seguridad sobre el negocio' },
    postpone: { impact: 'Positivo', description: 'Posponer actividades permitió manejar la crisis sin perder compromisos' },
    remote: { impact: 'Positivo', description: 'El cambio a remoto mantuvo la continuidad del negocio' },
    normal: { impact: 'Negativo', description: 'Mantener operaciones normales ignoró los riesgos' }
  }
};

export default function ResultsView() {
  const { state, resetSimulation } = useSimulation();

  if (!state.decisions || !state.score) {
    return null;
  }

  const { decisions, score, timeRemaining } = state;
  const timeUsed = 600 - timeRemaining; // 600 segundos = 10 minutos

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Positivo':
        return 'text-green-400';
      case 'Neutro':
        return 'text-yellow-400';
      case 'Negativo':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
    >
      <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
        Resultados de la Simulación
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold mb-4">Métricas Clave</h3>
          <div className="bg-gray-900/50 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-400">Tiempo utilizado</p>
            <p className="text-2xl font-bold">{Math.floor(timeUsed / 60)}:{(timeUsed % 60).toString().padStart(2, '0')}</p>
          </div>
          <div className="bg-gray-900/50 rounded-lg p-4 space-y-2">
            <p className="text-sm text-gray-400">Puntuación Final</p>
            <p className="text-2xl font-bold">{score}/100</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold mb-4">Impacto de Decisiones</h3>
          {Object.entries(decisions).map(([key, value]) => {
            if (key === 'additionalNotes' || key === 'timeUsed') return null;
            const decision = decisionImpactMap[key as keyof typeof decisionImpactMap][value as keyof typeof decisionImpactMap[keyof typeof decisionImpactMap]];
            
            return (
              <div key={key} className="bg-gray-900/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                  <span className={`text-sm font-semibold ${getImpactColor(decision.impact)}`}>
                    {decision.impact}
                  </span>
                </div>
                <p className="text-sm">{decision.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {decisions.additionalNotes && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Notas Adicionales</h3>
          <div className="bg-gray-900/50 rounded-lg p-4">
            <p className="text-sm whitespace-pre-wrap">{decisions.additionalNotes}</p>
          </div>
        </div>
      )}

      <div className="flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetSimulation}
          className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 
                   px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
        >
          Reiniciar Simulación
        </motion.button>
      </div>
    </motion.div>
  );
}
