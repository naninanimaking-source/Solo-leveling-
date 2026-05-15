'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Droplet, Sun } from 'lucide-react';
import { PastelCard, SystemButton } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';
import { cn } from '@/lib/utils';

export default function Skincare() {
  const [steps, setSteps] = useState([
    { id: 1, name: 'Cleansing', icon: Droplet, done: true },
    { id: 2, name: 'Toning', icon: Sparkles, done: false },
    { id: 3, name: 'Hydration', icon: Droplet, done: false },
    { id: 4, name: 'Sunscreen', icon: Sun, done: false },
  ]);

  const toggleStep = (id: number) => {
    setSteps(steps.map(s => s.id === id ? { ...s, done: !s.done } : s));
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Outer Shell</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">SKINCARE ROUTINE</p>
      </header>

      <div className="grid grid-cols-1 gap-4 mb-8">
        {steps.map((step) => (
          <PastelCard key={step.id} className="flex items-center gap-4 py-4 px-6">
            <div className="w-10 h-10 rounded-xl bg-pastel-mint/30 flex items-center justify-center text-pastel-mint">
                <step.icon size={20} />
            </div>
            <span className="flex-1 font-bold text-gray-700">{step.name}</span>
            <button
              onClick={() => toggleStep(step.id)}
              className={cn("w-6 h-6 rounded-md border-2 transition-colors flex items-center justify-center", step.done ? 'bg-pastel-mint border-pastel-mint' : 'border-gray-100')}
            >
                {step.done && <Check size={14} className="text-white" />}
            </button>
          </PastelCard>
        ))}
      </div>

      <PastelCard className="bg-pastel-lavender/10 border-pastel-lavender/30">
        <h3 className="text-xs font-black text-pastel-lavender uppercase tracking-[0.2em] mb-3">System Note</h3>
        <p className="text-sm text-gray-600 leading-relaxed italic">
          "Consistency is the key to aesthetic evolution. Your outer shell reflects your inner mana."
        </p>
      </PastelCard>

      <BottomNav />
    </div>
  );
}
