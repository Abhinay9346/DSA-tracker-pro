'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const quotes = [
  "The only way to do great work is to love what you do.",
  "Success is the sum of small efforts, repeated day in and day out.",
  "Don't watch the clock; do what it does. Keep going.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "It always seems impossible until it's done.",
  "The best way to predict the future is to create it.",
  "Your time is limited, don't waste it living someone else's life.",
  "The only limit to our realization of tomorrow will be our doubts of today.",
];

export function DailyQuote() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    setIndex(dayOfYear % quotes.length);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3 rounded-2xl border border-border/50 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 p-4 backdrop-blur-sm"
    >
      <Quote className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
      <div>
        <p className="text-sm font-medium italic text-foreground">{quotes[index]}</p>
        <p className="mt-1 text-xs text-muted-foreground">Daily Motivation</p>
      </div>
    </motion.div>
  );
}
