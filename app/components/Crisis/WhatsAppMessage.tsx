'use client';

import { MessageType } from '@/app/lib/types';
import { motion } from 'framer-motion';

interface WhatsAppMessageProps {
  message: MessageType;
}

export default function WhatsAppMessage({ message }: WhatsAppMessageProps) {
  const bubbleClass = message.sent ? 'whatsapp-sent' : 'whatsapp-received';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`whatsapp-bubble ${bubbleClass} max-w-[280px] p-3 rounded-2xl my-2`}>
        {!message.sent && (
          <div className="text-xs font-semibold text-blue-600 mb-1">
            {message.sender}
          </div>
        )}
        <div className="text-sm">
          {message.message}
        </div>
      </div>
    </motion.div>
  );
}
