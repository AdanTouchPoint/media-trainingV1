'use client';

import { Decision } from '@/app/lib/types';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface DecisionFormProps {
  onSubmit: (decisions: Decision) => void;
  timeUsed: number;
}

export default function DecisionForm({ onSubmit, timeUsed }: DecisionFormProps) {
  const [decisions, setDecisions] = useState<Partial<Decision>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onSubmit({
        ...decisions,
        timeUsed,
      } as Decision);
    }
  };

  const isFormValid = () => {
    return (
      decisions.immediateAction &&
      decisions.teamComm &&
      decisions.clientAction &&
      decisions.additionalNotes !== undefined
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
        >
          <h2 className="text-xl font-semibold mb-4 text-red-400">🚨 Acción Inmediata</h2>
          <div className="space-y-3">
            {[
              { value: 'evacuate', label: 'Evacuar las oficinas inmediatamente' },
              { value: 'police', label: 'Contactar a las autoridades' },
              { value: 'security', label: 'Notificar a seguridad del edificio' },
              { value: 'continue', label: 'Continuar operaciones normalmente' },
            ].map((option) => (
              <label key={option.value} className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="immediateAction"
                  value={option.value}
                  onChange={(e) =>
                    setDecisions({ ...decisions, immediateAction: e.target.value as Decision['immediateAction'] })
                  }
                  className="form-radio text-red-500"
                />
                <span className="text-gray-300">{option.label}</span>
              </label>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
        >
          <h2 className="text-xl font-semibold mb-4 text-purple-400">💬 Comunicación con el Equipo</h2>
          <div className="space-y-3">
            {[
              { value: 'transparent', label: 'Comunicación total y transparente' },
              { value: 'partial', label: 'Información parcial y controlada' },
              { value: 'minimal', label: 'Comunicación mínima necesaria' },
              { value: 'silence', label: 'Mantener silencio por ahora' },
            ].map((option) => (
              <label key={option.value} className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="teamComm"
                  value={option.value}
                  onChange={(e) =>
                    setDecisions({ ...decisions, teamComm: e.target.value as Decision['teamComm'] })
                  }
                  className="form-radio text-purple-500"
                />
                <span className="text-gray-300">{option.label}</span>
              </label>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 md:col-span-2"
        >
          <h2 className="text-xl font-semibold mb-4 text-blue-400">🤝 Manejo de Clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { value: 'cancel', label: 'Cancelar todas las reuniones' },
              { value: 'postpone', label: 'Posponer reuniones críticas' },
              { value: 'remote', label: 'Cambiar a modalidad remota' },
              { value: 'normal', label: 'Mantener agenda normal' },
            ].map((option) => (
              <label key={option.value} className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="clientAction"
                  value={option.value}
                  onChange={(e) =>
                    setDecisions({ ...decisions, clientAction: e.target.value as Decision['clientAction'] })
                  }
                  className="form-radio text-blue-500"
                />
                <span className="text-gray-300">{option.label}</span>
              </label>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
      >
        <h2 className="text-xl font-semibold mb-4 text-green-400">📝 Notas Adicionales</h2>
        <textarea
          value={decisions.additionalNotes || ''}
          onChange={(e) => setDecisions({ ...decisions, additionalNotes: e.target.value })}
          className="w-full h-32 bg-gray-700 text-white rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Escribe aquí cualquier consideración adicional..."
        />
      </motion.div>

      <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={!isFormValid()}
          className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 
                   px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 
                   disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ✅ Confirmar Decisiones
        </motion.button>
      </div>
    </form>
  );
}
