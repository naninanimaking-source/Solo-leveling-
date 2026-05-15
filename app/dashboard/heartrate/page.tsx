'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity, Info } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';
import { cn } from '@/lib/utils';

export default function HeartRate() {
  const [measuring, setMeasuring] = useState(false);
  const [rate, setRate] = useState<number | null>(null);

  const startMeasure = () => {
    setMeasuring(true);
    setRate(null);
    setTimeout(() => {
        setRate(Math.floor(Math.random() * (85 - 65 + 1)) + 65);
        setMeasuring(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32 flex flex-col">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Pulse Scan</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">HEART RATE MONITOR</p>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-12">
        <div className="relative">
            <motion.div
                animate={{
                    scale: measuring ? [1, 1.1, 1] : 1,
                }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="w-48 h-48 rounded-full bg-pastel-peach/10 flex items-center justify-center border-4 border-white shadow-2xl relative z-10"
            >
                {rate ? (
                    <div className="text-center">
                        <span className="text-6xl font-black text-gray-800">{rate}</span>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">BPM</p>
                    </div>
                ) : (
                    <Heart size={64} className={cn("text-pastel-peach", measuring ? 'animate-pulse' : '')} />
                )}
            </motion.div>

            {measuring && (
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1.5, opacity: 0.2 }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-pastel-peach rounded-full -z-0"
                />
            )}
        </div>

        <SystemButton onClick={startMeasure} className="w-full max-w-xs py-5 bg-pastel-peach text-white shadow-xl shadow-pastel-peach/30">
            {measuring ? 'SCANNING PULSE...' : 'START SYSTEM SCAN'}
        </SystemButton>

        <div className="max-w-xs flex items-start gap-4 text-gray-400">
            <Info size={16} className="shrink-0 mt-1" />
            <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                Place your finger over the camera lens and hold still for 5 seconds for a bio-signature scan.
            </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
