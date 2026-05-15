'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Sparkles, Activity, Shield, Users } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function AdminPage() {
  const [code, setCode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const handleUnlock = () => {
    if (code === '3490') {
      setUnlocked(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite flex flex-col items-center justify-center p-6 pb-32">
      <AnimatePresence mode="wait">
        {!unlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            className="flex flex-col items-center gap-8"
          >
            <div className={cn("relative w-32 h-32 flex items-center justify-center bg-white rounded-full shadow-2xl border-4 border-pastel-lavender", error ? 'animate-shake' : '')}>
               <Lock size={48} className="text-pastel-lavender" />
            </div>
            <h1 className="text-2xl font-bold text-gray-700 uppercase tracking-[0.2em]">Restricted Area</h1>
            <div className="flex flex-col gap-4 w-full max-w-xs">
                <input
                  type="password"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="ENTER ACCESS CODE"
                  className="bg-white border-2 border-pastel-lavender rounded-2xl px-6 py-4 text-center text-xl tracking-[0.5em] focus:outline-none focus:border-pastel-sky transition-colors"
                />
                <SystemButton onClick={handleUnlock}>UNLOCK SYSTEM</SystemButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl flex flex-col gap-6"
          >
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">System Administrator</h1>
                <div className="bg-pastel-sky/20 text-pastel-sky px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Active Level 99</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <PastelCard className="bg-pastel-lavender/10">
                    <div className="flex items-center gap-2 mb-2">
                        <Users size={14} className="text-pastel-lavender" />
                        <h3 className="text-xs font-bold text-gray-400 uppercase">Total Users</h3>
                    </div>
                    <p className="text-4xl font-black text-gray-800">102,490</p>
                </PastelCard>
                <PastelCard className="bg-pastel-mint/10">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles size={14} className="text-pastel-mint" />
                        <h3 className="text-xs font-bold text-gray-400 uppercase">Pro Subscribers</h3>
                    </div>
                    <p className="text-4xl font-black text-gray-800">42,012</p>
                </PastelCard>
                <PastelCard className="bg-pastel-peach/10">
                    <div className="flex items-center gap-2 mb-2">
                        <Activity size={14} className="text-pastel-peach" />
                        <h3 className="text-xs font-bold text-gray-400 uppercase">System Load</h3>
                    </div>
                    <p className="text-4xl font-black text-gray-800">12%</p>
                </PastelCard>
            </div>

            <Link href="/admin/agent">
                <PastelCard className="group hover:border-pastel-sky transition-colors cursor-pointer border-2 border-dashed border-pastel-sky/20 bg-pastel-sky/5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-pastel-sky flex items-center justify-center text-white shadow-lg shadow-pastel-sky/20">
                                <Shield size={32} />
                            </div>
                            <div>
                                <h2 className="text-xl font-black text-gray-800 uppercase tracking-tight">Invoke Sovereign Agent</h2>
                                <p className="text-xs font-bold text-pastel-sky uppercase tracking-widest">Most Powerful AI Interface</p>
                            </div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:translate-x-2 transition-transform">
                            <Sparkles size={20} className="text-pastel-sky" />
                        </div>
                    </div>
                </PastelCard>
            </Link>

            <PastelCard className="p-10 border-pastel-peach/30 bg-pastel-peach/5">
                <h3 className="text-sm font-black text-gray-800 uppercase mb-4 tracking-widest">Global Events</h3>
                <div className="space-y-4">
                    {[1,2,3].map(i => (
                        <div key={i} className="flex items-center gap-4 text-xs font-bold text-gray-500 border-b border-gray-100 pb-3 last:border-0">
                            <span className="text-pastel-peach">12:4{i} PM</span>
                            <span className="uppercase tracking-widest">User #39{i}4 upgraded to PRO mode</span>
                        </div>
                    ))}
                </div>
            </PastelCard>

            <SystemButton onClick={() => window.location.href = '/dashboard'} variant="secondary" className="mt-4">
                RETURN TO DASHBOARD
            </SystemButton>
          </motion.div>
        )}
      </AnimatePresence>
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
