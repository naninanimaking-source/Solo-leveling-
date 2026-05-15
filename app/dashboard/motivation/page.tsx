'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, RefreshCcw } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';

const quotes = [
    "I'm the only one who can level up.",
    "If it's for my dream, I'll put my life on the line.",
    "A weak person only makes excuses.",
    "I will become stronger. Much stronger.",
    "The world is a place where only the strong survive."
];

export default function Motivation() {
  const [quote, setQuote] = useState(quotes[0]);

  const refresh = () => {
    const next = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(next);
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32 flex flex-col">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Ego Spike</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">INSTANT MOTIVATION</p>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-12">
        <PastelCard className="w-full py-20 px-8 text-center relative overflow-hidden">
            <Zap className="absolute -top-10 -right-10 text-pastel-lavender/10" size={200} />
            <motion.p
                key={quote}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-2xl font-black text-gray-800 leading-tight italic uppercase italic"
            >
                "{quote}"
            </motion.p>
        </PastelCard>

        <SystemButton onClick={refresh} className="flex items-center gap-2">
            <RefreshCcw size={20} />
            <span>LEVEL UP MINDSET</span>
        </SystemButton>
      </div>

      <BottomNav />
    </div>
  );
}
