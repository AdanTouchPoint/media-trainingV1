'use client';

import { EmailContent } from '@/app/lib/types';
import { motion } from 'framer-motion';

interface EmailAlertProps {
  content: EmailContent;
}

export default function EmailAlert({ content }: EmailAlertProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg p-6 shadow-lg"
    >
      <div className="border-b border-gray-200 pb-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-800">📧 Correo Electrónico</h3>
      </div>

      <div className="space-y-3 text-gray-700">
        <div className="flex">
          <span className="font-semibold w-20">De:</span>
          <span>{content.from}</span>
        </div>
        <div className="flex">
          <span className="font-semibold w-20">Para:</span>
          <span>{content.to}</span>
        </div>
        <div className="flex">
          <span className="font-semibold w-20">Asunto:</span>
          <span className="font-medium text-red-600">{content.subject}</span>
        </div>
      </div>

      <div className="mt-6 bg-gray-50 p-4 rounded border-l-4 border-red-500">
        <pre className="whitespace-pre-wrap font-sans text-gray-800">{content.body}</pre>
      </div>
    </motion.div>
  );
}
