'use client';
import { motion } from 'framer-motion';
import { Zap, Crown, Shield, Activity, Users, Star } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-pastel-offwhite text-gray-800 font-sans selection:bg-pastel-lavender overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-20 h-20 bg-pastel-lavender rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-pastel-lavender/20"
        >
          <Zap size={40} className="text-charcoal" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-[0.8]"
        >
          Level Up <br/> <span className="text-pastel-sky">Yourself</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-md text-gray-500 font-bold uppercase tracking-[0.2em] text-xs mb-12"
        >
          The definitive system for physical, mental, and aesthetic evolution.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
          <SystemButton onClick={() => window.location.href = '/login'} className="flex-1 py-5 text-lg font-black tracking-widest shadow-xl shadow-pastel-lavender/40">
            ENTER SYSTEM
          </SystemButton>
          <SystemButton variant="secondary" className="flex-1 py-5 text-lg font-black tracking-widest bg-white">
            EXPLORE
          </SystemButton>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-pastel-mint/20 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 -right-20 w-80 h-80 bg-pastel-peach/20 rounded-full blur-[120px] -z-10" />
      </section>

      {/* Features Grid */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PastelCard className="bg-pastel-lavender/5 border-none shadow-none p-10">
              <Crown className="text-pastel-lavender mb-6" size={32} />
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Pro Mastery</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Unlock specialized AI agents for customized workout and nutrition regimens.
              </p>
            </PastelCard>

            <PastelCard className="bg-pastel-sky/5 border-none shadow-none p-10">
              <Shield className="text-pastel-sky mb-6" size={32} />
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Robust System</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                A seamless, secure environment monitored by the Robust AI System.
              </p>
            </PastelCard>

            <PastelCard className="bg-pastel-peach/5 border-none shadow-none p-10">
              <Activity className="text-pastel-peach mb-6" size={32} />
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Evolution Tracking</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                Track every quest, every meal, and every meditation session.
              </p>
            </PastelCard>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-6 py-24 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-center gap-1 mb-6">
            {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#FFDAB9" className="text-pastel-peach" />)}
          </div>
          <p className="text-2xl font-medium text-gray-700 italic mb-8 leading-snug">
            "This system changed my life. I went from Level 1 to Level 50 in just three months. The UI is aesthetic and the AI coach is incredible."
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-pastel-lavender" />
            <div className="text-left">
              <p className="font-black text-xs uppercase tracking-widest">Sung Jin-Woo</p>
              <p className="text-[10px] font-bold text-gray-400">S-RANK HUNTER</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-gray-50 text-center">
        <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">
          Solo Leveling Glow Up &copy; 2026 System Created
        </p>
      </footer>
    </div>
  );
}
