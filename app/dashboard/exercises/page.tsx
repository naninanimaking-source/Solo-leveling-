'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Dumbbell, ArrowRight } from 'lucide-react';
import { PastelCard, SystemButton } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';

const sampleExercises = [
    { name: 'Deadlift', target: 'Back/Legs', level: 'S-Rank' },
    { name: 'Bench Press', target: 'Chest', level: 'A-Rank' },
    { name: 'Pull Ups', target: 'Back', level: 'B-Rank' },
    { name: 'Military Press', target: 'Shoulders', level: 'A-Rank' },
    { name: 'Bulgarian Split Squats', target: 'Legs', level: 'S-Rank' },
];

export default function ExerciseLibrary() {
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Technique Vault</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">1000+ EXERCISES</p>
      </header>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white border border-gray-100 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-pastel-lavender transition-all shadow-sm"
            placeholder="Search exercises..."
        />
      </div>

      <div className="flex flex-col gap-4">
        {sampleExercises.map((ex, i) => (
            <PastelCard key={i} className="flex items-center justify-between py-5">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-pastel-offwhite flex items-center justify-center">
                        <Dumbbell size={20} className="text-gray-400" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 tracking-tight">{ex.name}</h3>
                        <p className="text-[10px] font-bold text-pastel-sky uppercase tracking-widest">{ex.target}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black px-2 py-1 bg-gray-50 rounded-md text-gray-400 border border-gray-100">{ex.level}</span>
                    <ArrowRight size={16} className="text-gray-300" />
                </div>
            </PastelCard>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
