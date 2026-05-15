'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Ruler, Sparkles, Send } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';

export default function HeightPredictor() {
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const predict = () => {
    setLoading(true);
    setTimeout(() => {
        setResult("185.4 cm");
        setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Apex Projection</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">AI HEIGHT PREDICTOR</p>
      </header>

      <PastelCard className="p-8 mb-8">
        <div className="flex flex-col gap-6">
            <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Father's Height (cm)</label>
                <input type="number" className="w-full bg-pastel-offwhite rounded-xl p-4 font-bold" placeholder="175" />
            </div>
            <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Mother's Height (cm)</label>
                <input type="number" className="w-full bg-pastel-offwhite rounded-xl p-4 font-bold" placeholder="162" />
            </div>
            <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Current Age</label>
                <input type="number" className="w-full bg-pastel-offwhite rounded-xl p-4 font-bold" placeholder="17" />
            </div>
            <SystemButton onClick={predict} className="py-4">
                {loading ? 'ANALYZING GENETICS...' : 'PREDICT EVOLUTION'}
            </SystemButton>
        </div>
      </PastelCard>

      {result && (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <PastelCard className="bg-pastel-sky/10 border-pastel-sky/30 text-center py-12">
                <p className="text-xs font-bold text-pastel-sky uppercase tracking-[0.3em] mb-4 text-center">Projected Height</p>
                <h2 className="text-6xl font-black text-gray-800 tracking-tighter">{result}</h2>
                <div className="mt-8 flex items-center justify-center gap-2 text-gray-400">
                    <Sparkles size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">94% Confidence Interval</span>
                </div>
            </PastelCard>
        </motion.div>
      )}

      <BottomNav />
    </div>
  );
}
