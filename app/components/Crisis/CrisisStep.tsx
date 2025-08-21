'use client';

import { CrisisStep as CrisisStepType } from '@/app/lib/types';
import { useSimulation } from '@/app/context/SimulationContext';
import WhatsAppMessage from './WhatsAppMessage';
import DecisionStep from '../Decision/DecisionStep';
import { motion } from 'framer-motion';
import { crisisSteps } from '@/app/lib/crisisData';

interface CrisisStepProps {
  step: CrisisStepType;
}

export default function CrisisStep({ step }: CrisisStepProps) {
  const { state } = useSimulation();
  const renderContent = () => {
    switch (step.type) {
      case 'whatsapp':
        return (
          <div className="bg-green-900/20 rounded-2xl p-4 border border-green-700">
            <h3 className="text-lg font-semibold mb-4 text-green-400">💬 Chat Grupal TouchPoint</h3>
            <div className="space-y-2">
              {step.content.messages.map((message, index) => (
                <WhatsAppMessage
                  key={index}
                  message={message}
                />
              ))}
            </div>
          </div>
        );

      case 'email':
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="email-container"
          >
            <h3 className="text-lg font-semibold mb-4 text-blue-400">📧 Correo Electrónico</h3>
            <div className="mb-2 text-gray-800"><strong>De:</strong> {step.content.from}</div>
            <div className="mb-2 text-gray-800"><strong>Para:</strong> {step.content.to}</div>
            <div className="mb-4 text-gray-800"><strong>Asunto:</strong> {step.content.subject}</div>
            <div className="bg-white text-gray-800 p-4 rounded border-l-4 border-red-500">
              <pre className="whitespace-pre-wrap font-sans">{step.content.body}</pre>
            </div>
          </motion.div>
        );

      case 'mixed':
        return (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-red-900/30 border border-red-600 rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold mb-2 text-red-400">📦 Alerta de Seguridad</h3>
              <p className="text-red-200">{step.content.package}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-orange-900/30 border border-orange-600 rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold mb-4 text-orange-400">⚠️ Mensajes Amenazantes</h3>
              <div className="space-y-2">
                {step.content.threats.map((threat, index) => (
                  <div key={index} className="bg-orange-800/30 p-3 rounded space-y-2">
                    <p className="text-orange-200">
                      <span className="text-orange-400 font-semibold">Para:</span> {threat.recipient}
                    </p>
                    <p className="text-orange-200">
                      <span className="text-orange-400 font-semibold">Mensaje:</span> {threat.message}
                    </p>
                    <p className="text-orange-200 text-sm">
                      <span className="text-orange-400 font-semibold">Número:</span> {threat.number}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        );

      case 'explosion':
        return (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-red-900/30 border border-red-600 rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold mb-2 text-red-400">💥 Explosión</h3>
              <p className="text-red-200">{step.content.explosion}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-blue-900/30 border border-blue-600 rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold mb-4 text-blue-400">🐦 Reacciones en Twitter</h3>
              <div className="space-y-3">
                {step.content.tweets.map((tweet, index) => (
                  <div key={index} className="bg-blue-800/30 p-3 rounded">
                    <p className="text-sm font-semibold text-blue-300">{tweet.user}</p>
                    <p className="text-xs text-blue-400 mb-1">{tweet.handle}</p>
                    <p className="text-blue-100">{tweet.message}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-green-900/20 rounded-lg p-4 border border-green-700"
            >
              <h3 className="text-lg font-semibold mb-4 text-green-400">💬 Chat</h3>
              <div className="space-y-2">
                {step.content.whatsapp.map((message, index) => (
                  <WhatsAppMessage
                    key={index}
                    message={message}
                  />
                ))}
              </div>
            </motion.div>

            {step.content.threat && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="bg-orange-900/30 border border-orange-600 rounded-lg p-4"
              >
                <h3 className="text-lg font-semibold mb-4 text-orange-400">⚠️ Nueva Amenaza</h3>
                <div className="bg-orange-800/30 p-3 rounded space-y-2">
                  <p className="text-orange-200">
                    <span className="text-orange-400 font-semibold">Para:</span> {step.content.threat.recipient}
                  </p>
                  <p className="text-orange-200">
                    <span className="text-orange-400 font-semibold">Mensaje:</span> {step.content.threat.message}
                  </p>
                  <p className="text-orange-200 text-sm">
                    <span className="text-orange-400 font-semibold">Número:</span> {step.content.threat.number}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        );

      case 'instructions':
        return (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-4"
            >
              <h3 className="text-lg font-semibold mb-4 text-yellow-400">{step.content.title}</h3>
              <div className="space-y-3">
                {step.content.instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <span className="text-yellow-400">•</span>
                    <p className="text-yellow-200">{instruction}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-yellow-900/40 rounded border border-yellow-700">
                <p className="text-yellow-300 font-semibold">{step.content.urgency}</p>
              </div>
            </motion.div>


          </>
        );

      default:
        return <div>Tipo de contenido no soportado</div>;
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-red-400">{step.title}</h2>
      <div className="text-sm text-gray-400 mb-6">🕐 {step.time}</div>
      {renderContent()}
    </div>
  );
}
