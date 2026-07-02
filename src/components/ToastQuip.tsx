import React, { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ToastQuipProps {
  messages: string[];
  interval?: number; // in milliseconds
  context: "loading" | "banner";
  onDismiss?: () => void;
  id?: string;
}

export default function ToastQuip({
  messages,
  interval = 3000,
  context,
  onDismiss,
  id
}: ToastQuipProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, interval);
    return () => clearInterval(timer);
  }, [messages, interval]);

  if (context === "loading") {
    return (
      <div
        id={id || "toast-quip-loading"}
        className="flex flex-col items-center justify-center min-h-[80px]"
      >
        <div className="h-8 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="text-base text-gray-700 font-medium text-center font-sans tracking-wide max-w-md"
            >
              {messages[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // Banner context: dismissible small pill/card style
  return (
    <div
      id={id || "toast-quip-banner"}
      className="relative flex items-center justify-between gap-3 px-4 py-3 bg-[#C084FC] border-[3px] border-black rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,1)]"
    >
      <div className="flex items-center gap-2.5">
        <Sparkles className="w-5 h-5 text-black stroke-[2.5px] shrink-0 animate-bounce" />
        <div className="h-6 overflow-hidden flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -5 }}
              transition={{ duration: 0.4 }}
              className="text-xs sm:text-sm font-black text-black uppercase tracking-wide"
            >
              {messages[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-black hover:bg-black/10 transition-colors p-1 rounded-md border border-transparent hover:border-black"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4 stroke-[2.5px]" />
        </button>
      )}
    </div>
  );
}
