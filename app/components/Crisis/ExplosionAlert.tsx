'use client';

import { ExplosionContent } from '@/app/lib/types';
import { motion } from 'framer-motion';
import WhatsAppMessage from './WhatsAppMessage';

interface ExplosionAlertProps {
  content: ExplosionContent;
}

export default function ExplosionAlert({ content }: ExplosionAlertProps) {
  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          duration: 0.8
        }}
        className="bg-red-900/50 border-2 border-red-500 rounded-2xl p-6 text-center"
      >
        <h3 className="text-2xl font-bold mb-4 text-red-400">💥 EXPLOSIÓN</h3>
        <p className="text-xl text-red-200">{content.explosion}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-blue-900/30 border border-blue-600 rounded-lg p-4"
      >
        <h3 className="text-lg font-semibold mb-4 text-blue-400">🐦 Redes Sociales - Trending</h3>
        <div className="space-y-3">
          {content.tweets.map((tweet, index) => (
            <div
              key={index}
              className="bg-blue-800/30 p-3 rounded"
            >
              <p className="text-blue-200">{tweet}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-green-900/20 rounded-2xl p-4 border border-green-700"
      >
        <h3 className="text-lg font-semibold mb-4 text-green-400">💬 Mensajes Adicionales</h3>
        <div className="space-y-2">
          {content.whatsapp.map((message, index) => (
            <WhatsAppMessage key={index} message={message} />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="bg-purple-900/30 border border-purple-600 rounded-lg p-4"
      >
        <h3 className="text-lg font-semibold mb-4 text-purple-400">⚠️ Amenaza Personal</h3>
        <div className="bg-purple-800/30 p-4 rounded">
          <p className="text-purple-200 font-medium">
            {/* Aquí iría el contenido de la amenaza personal */}
            Tienen 24 horas para evacuar o enfrentar las consecuencias
          </p>
        </div>
      </motion.div>
    </div>
  );
}
