import React from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

const BotTyping = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3 sm:gap-4 mb-6"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400">
        <Cpu size={16} />
      </div>
      <div className="bg-slate-800/80 px-4 py-3 rounded-2xl rounded-tl-none border border-slate-700/50 shadow-sm flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 bg-primary-500/60 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-1.5 h-1.5 bg-primary-500/60 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-1.5 h-1.5 bg-primary-500/60 rounded-full animate-bounce"></span>
      </div>
    </motion.div>
  );
};

export default BotTyping;
