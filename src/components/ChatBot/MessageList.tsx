import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, User } from 'lucide-react';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface MessageListProps {
  messages: Message[];
}

export const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  return (
    <div className="space-y-3 p-3">
      <AnimatePresence initial={false}>
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-2 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`p-1.5 rounded-full ${message.role === 'assistant' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'} shrink-0`}>
              {message.role === 'assistant' ? <Bot size={12} /> : <User size={12} />}
            </div>
            <div className={`max-w-[85%] px-3 py-1.5 rounded-xl text-[11px] leading-relaxed ${
              message.role === 'assistant' 
                ? 'bg-white border border-slate-100 text-slate-700 shadow-sm' 
                : 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
            }`}>
              {message.content}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
