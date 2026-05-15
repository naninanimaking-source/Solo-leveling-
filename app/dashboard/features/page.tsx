'use client';
import { cn } from "@/lib/utils";
import {
  Flame, Brain, BookOpen, Droplets, Sparkles,
  Ruler, Dumbbell, Heart, Zap, User,
  Shield, Activity, Lock, Target
} from 'lucide-react';
import Link from 'next/link';
import { BottomNav } from '@/components/ui/BottomNav';
import { PastelCard } from '@/components/ui/System';
import { Utensils } from 'lucide-react';

const features = [
  { name: 'Quest Dashboard', path: '/dashboard', icon: Target, color: 'bg-pastel-lavender' },
  { name: 'Daily Training', path: '/training', icon: Flame, color: 'bg-pastel-peach' },
  { name: 'Shadow Workouts', path: '/workouts', icon: Dumbbell, color: 'bg-pastel-sky' },
  { name: 'Elixir Nutrition', path: '/nutrition', icon: Utensils, color: 'bg-pastel-mint' },
  { name: 'Memory Sync', path: '/dashboard/journal', icon: BookOpen, color: 'bg-pastel-lavender' },
  { name: 'Void Meditation', path: '/dashboard/meditation', icon: Brain, color: 'bg-pastel-sky' },
  { name: 'Outer Shell', path: '/dashboard/skincare', icon: Sparkles, color: 'bg-pastel-mint' },
  { name: 'Apex Projection', path: '/dashboard/height', icon: Ruler, color: 'bg-pastel-peach' },
  { name: 'Pulse Scan', path: '/dashboard/heartrate', icon: Heart, color: 'bg-pastel-peach' },
  { name: 'Technique Vault', path: '/dashboard/exercises', icon: Dumbbell, color: 'bg-pastel-sky' },
  { name: 'Ego Spike', path: '/dashboard/motivation', icon: Zap, color: 'bg-pastel-lavender' },
  { name: 'Hydration Sync', path: '/dashboard/water', icon: Droplets, color: 'bg-pastel-sky' },
  { name: 'Admin System', path: '/admin', icon: Lock, color: 'bg-gray-800 text-white' },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">System Features</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">ACTIVE MODULES: {features.length}</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {features.map((f, i) => (
          <Link key={i} href={f.path}>
            <PastelCard className="flex flex-col items-center gap-3 py-8 hover:scale-[1.02] transition-transform cursor-pointer h-full">
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", f.color)}>
                <f.icon size={24} />
              </div>
              <span className="text-[10px] font-black text-gray-700 uppercase tracking-tight text-center">{f.name}</span>
            </PastelCard>
          </Link>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
