'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Plus, Minus, Info } from 'lucide-react';
import { PastelCard, SystemButton } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';

export default function WaterTracker() {
  const [cups, setCups] = useState(4);
  const goal = 10;

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Hydration Sync</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">WATER TRACKER</p>
      </header>

      <PastelCard className="flex flex-col items-center justify-center py-12 mb-8 bg-pastel-sky/5 border-pastel-sky/20">
        <motion.div
            animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="mb-8"
        >
            <Droplets size={80} className="text-pastel-sky" />
        </motion.div>

        <div className="text-center">
            <p className="text-6xl font-black text-gray-800">{cups}</p>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">CUPS COMPLETED</p>
            <p className="mt-2 text-pastel-sky font-bold text-xs uppercase tracking-widest">GOAL: {goal} CUPS</p>
        </div>
      </PastelCard>

      <div className="flex gap-4 mb-8">
        <SystemButton onClick={() => setCups(Math.max(0, cups - 1))} className="flex-1 py-6 bg-white border-pastel-peach text-pastel-peach" variant="secondary">
            <Minus size={24} />
        </SystemButton>
        <SystemButton onClick={() => setCups(cups + 1)} className="flex-1 py-6 bg-pastel-sky text-white">
            <Plus size={24} />
        </SystemButton>
      </div>

      <div className="bg-white p-4 rounded-2xl flex items-start gap-4 border border-gray-100">
        <Info className="text-pastel-sky shrink-0" size={20} />
        <p className="text-xs text-gray-500 leading-relaxed font-medium">
            Proper hydration improves mana regeneration and skin quality. Aim for at least 3 liters today.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
