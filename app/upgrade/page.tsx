'use client';
import { motion } from 'framer-motion';
import { Crown, Check, ArrowRight } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';

export default function Upgrade() {
  const plans = [
    { name: 'Starter Hunter', price: '₹199', features: ['AI Coach Access', 'Workout Library', 'Basic Tracking'], link: 'https://rzp.io/rzp/naLFQJy' },
    { name: 'S-Rank Member', price: '₹400', features: ['Specialized AI Agents', 'Full Data Analytics', 'Admin Agent Access', 'Ad-Free Evolution'], link: 'https://rzp.io/rzp/25IpOQl' },
  ];

  return (
    <div className="min-h-screen bg-pastel-lavender/10 p-6 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-black text-gray-800 tracking-tighter uppercase mb-4 text-center">Break Your Limits</h1>
      <p className="text-xs font-bold text-gray-400 tracking-widest mb-12 text-center">CHOOSE YOUR EVOLUTION PATH</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {plans.map((plan, i) => (
          <PastelCard key={i} className="flex flex-col gap-6 p-8 relative overflow-hidden bg-white">
            {i === 1 && <div className="absolute top-4 right-4 bg-pastel-sky text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Recommended</div>}
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight">{plan.name}</h2>
              <p className="text-4xl font-black text-pastel-sky">{plan.price}</p>
            </div>

            <div className="flex flex-col gap-3">
              {plan.features.map((f, j) => (
                <div key={j} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-pastel-mint flex items-center justify-center">
                    <Check size={12} className="text-charcoal" />
                  </div>
                  <span className="text-sm font-medium text-gray-600">{f}</span>
                </div>
              ))}
            </div>

            <SystemButton onClick={() => window.open(plan.link, '_blank')} className="mt-4 py-4 flex items-center justify-center gap-2">
              <span>SUBSCRIBE NOW</span>
              <ArrowRight size={18} />
            </SystemButton>
          </PastelCard>
        ))}
      </div>

      <button onClick={() => window.location.href = '/dashboard'} className="mt-12 text-xs font-black text-gray-400 uppercase tracking-[0.2em] hover:text-gray-600 transition-colors">
        REMAIN A WEAK HUNTER (BACK TO DASHBOARD)
      </button>
    </div>
  );
}
