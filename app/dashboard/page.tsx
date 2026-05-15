'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, Droplets, BookOpen, Brain, Zap } from 'lucide-react';
import { PastelCard, SystemButton } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const [habits, setHabits] = useState([
    { id: 1, name: '100 Pushups', completed: true, icon: Flame, color: 'bg-pastel-peach' },
    { id: 2, name: 'Meditation', completed: false, icon: Brain, color: 'bg-pastel-lavender' },
    { id: 3, name: 'Read 10 Pages', completed: true, icon: BookOpen, color: 'bg-pastel-mint' },
    { id: 4, name: 'Drink 3L Water', completed: false, icon: Droplets, color: 'bg-pastel-sky' },
  ]);

  const toggleHabit = (id: number) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="flex items-center justify-between mb-10">
        <div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Status: Hunter</p>
          <h1 className="text-3xl font-black text-gray-800 tracking-tighter">Level 24</h1>
        </div>
        <div className="w-12 h-12 bg-pastel-lavender rounded-2xl flex items-center justify-center shadow-inner">
          <Zap className="text-charcoal" />
        </div>
      </header>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-700 uppercase tracking-tight">Daily Quests</h2>
          <span className="text-xs font-bold text-pastel-sky">2/4 COMPLETED</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {habits.map((habit) => (
            <motion.div
              key={habit.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleHabit(habit.id)}
              className={cn("flex items-center gap-4 p-4 rounded-3xl bg-white border border-gray-100 shadow-sm cursor-pointer transition-all", habit.completed ? 'opacity-50' : '')}
            >
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", habit.color)}>
                <habit.icon className="text-charcoal" size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{habit.name}</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Quest</p>
              </div>
              <div className={cn("w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors", habit.completed ? 'bg-pastel-sky border-pastel-sky' : 'border-gray-100')}>
                {habit.completed && <Check size={16} className="text-white" />}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 mb-8">
        <PastelCard className="bg-pastel-mint/20">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Health</h3>
          <p className="text-2xl font-black text-gray-800">98%</p>
          <div className="h-1 bg-pastel-mint rounded-full mt-2 w-full" />
        </PastelCard>
        <PastelCard className="bg-pastel-lavender/20">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Mana</h3>
          <p className="text-2xl font-black text-gray-800">450/600</p>
          <div className="h-1 bg-pastel-lavender rounded-full mt-2 w-3/4" />
        </PastelCard>
      </section>

      <SystemButton className="w-full py-5 text-lg font-black tracking-[0.1em] shadow-xl shadow-pastel-lavender/50">
        START TRAINING
      </SystemButton>

      <BottomNav />
    </div>
  );
}
