import React, { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-2.5 border-t border-slate-100 bg-white/50 backdrop-blur-sm">
      <div className="relative flex items-center gap-2">
        <div className="absolute left-3 text-indigo-500">
          <Sparkles size={14} />
        </div>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="描述你的设计意图..."
          disabled={isLoading}
          className="pl-9 pr-12 h-10 text-xs bg-slate-50 border-slate-200 focus:bg-white transition-all rounded-full"
        />
        <Button 
          type="submit" 
          size="icon" 
          disabled={isLoading || !input.trim()}
          className="absolute right-1 w-8 h-8 rounded-full bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          <Send size={14} />
        </Button>
      </div>
    </form>
  );
};
