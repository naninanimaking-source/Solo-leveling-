'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Play, Pause, RefreshCw } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';

export default function Meditation() {
  const [seconds, setSeconds] = useState(300);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      clearInterval(interval);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32 flex flex-col">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Void State</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">MANA CALIBRATION</p>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-12">
        <motion.div
            animate={{
                scale: isActive ? [1, 1.2, 1] : 1,
                opacity: isActive ? [0.6, 1, 0.6] : 1
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-64 rounded-full bg-pastel-lavender/20 flex items-center justify-center border-2 border-pastel-lavender/30 shadow-2xl shadow-pastel-lavender/20"
        >
            <span className="text-6xl font-black text-gray-800 tabular-nums">{formatTime(seconds)}</span>
        </motion.div>

        <div className="flex gap-4">
            <SystemButton
              variant="secondary"
              onClick={() => { setSeconds(300); setIsActive(false); }}
              className="p-4"
            >
                <RefreshCw size={24} />
            </SystemButton>
            <SystemButton
              onClick={() => setIsActive(!isActive)}
              className="px-12 py-4"
            >
                {isActive ? <Pause size={24} /> : <Play size={24} />}
            </SystemButton>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
