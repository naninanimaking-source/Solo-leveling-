'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, CheckCircle2, ChevronRight, Dumbbell } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';
import { cn } from '@/lib/utils';

const trainingSteps = [
  { name: '100 Push-ups', duration: 120 },
  { name: '100 Sit-ups', duration: 120 },
  { name: '100 Squats', duration: 120 },
  { name: '10km Run', duration: 1800 },
];

export default function TrainingSession() {
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(trainingSteps[0].duration);
  const [isActive, setIsActive] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      if (currentStep < trainingSteps.length - 1) {
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        setTimeLeft(trainingSteps[nextStep].duration);
      } else {
        setCompleted(true);
        setIsActive(false);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, currentStep]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-pastel-offwhite flex flex-col items-center justify-center p-6 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-8">
            <CheckCircle2 size={120} className="text-pastel-mint mx-auto" />
        </motion.div>
        <h1 className="text-4xl font-black text-gray-800 tracking-tighter uppercase mb-4">Daily Quest Completed</h1>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-12">YOU HAVE GAINED 2000 EXP</p>
        <SystemButton onClick={() => window.location.href = '/dashboard'} className="w-full max-w-xs py-4">RETURN TO DASHBOARD</SystemButton>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col p-6">
      <header className="mb-12 flex justify-between items-end">
        <div>
            <h1 className="text-4xl font-black tracking-tighter text-gray-800 uppercase">{trainingSteps[currentStep].name}</h1>
            <p className="text-xs font-bold text-gray-400 tracking-[0.3em]">STEP {currentStep + 1} OF {trainingSteps.length}</p>
        </div>
        <Dumbbell size={32} className="text-pastel-lavender" />
      </header>

      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="text-[120px] font-black tabular-nums text-gray-800 leading-none mb-12">
            {formatTime(timeLeft)}
        </div>

        <div className="flex gap-4 w-full max-w-sm">
            <SystemButton
              onClick={() => setIsActive(!isActive)}
              className={cn("flex-1 py-6 text-xl font-black", isActive ? 'bg-pastel-peach' : 'bg-pastel-lavender')}
            >
                {isActive ? <Pause size={32} /> : <Play size={32} />}
            </SystemButton>
            <SystemButton
              onClick={() => setTimeLeft(0)}
              variant="secondary"
              className="py-6 px-8 border-gray-100"
            >
                <ChevronRight size={32} />
            </SystemButton>
        </div>
      </div>

      <div className="mt-12 flex gap-2">
        {trainingSteps.map((_, i) => (
            <div key={i} className={cn("flex-1 h-2 rounded-full transition-all", i === currentStep ? 'bg-pastel-sky' : i < currentStep ? 'bg-pastel-mint' : 'bg-gray-100')} />
        ))}
      </div>
    </div>
  );
}
