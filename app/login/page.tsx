'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, UserPlus, Zap } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = async () => {
    // In a real production app, we would verify passwords.
    // For this build, we allow login by email and use the database to determine status.
    const res = await fetch('/api/auth/session', {
      method: 'POST',
      body: JSON.stringify({
        email,
        username: username || email.split('@')[0]
      })
    });
    if (res.ok) {
        window.location.href = '/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-pastel-lavender/30 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm"
      >
        <div className="flex items-center justify-center mb-10 gap-3">
            <div className="w-10 h-10 bg-pastel-lavender rounded-xl flex items-center justify-center">
                <Zap size={24} />
            </div>
            <h1 className="text-3xl font-black tracking-tighter">GLOW UP</h1>
        </div>

        <PastelCard>
            <h2 className="text-xl font-bold mb-6 text-center">{isLogin ? 'Welcome Back' : 'Join the System'}</h2>
            <div className="flex flex-col gap-4">
                <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-1 block">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-pastel-offwhite border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-pastel-lavender transition-all"
                      placeholder="hunter@system.com"
                    />
                </div>
                {!isLogin && (
                    <div>
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-1 block">Username</label>
                        <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="w-full bg-pastel-offwhite border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-pastel-lavender transition-all"
                          placeholder="SungJinWoo"
                        />
                    </div>
                )}
                <SystemButton onClick={handleSubmit} className="mt-2 py-4">
                    {isLogin ? 'LOGIN' : 'SIGN UP'}
                </SystemButton>
            </div>

            <p className="mt-6 text-center text-sm text-gray-500">
                {isLogin ? "Don't have an account?" : "Already a member?"}{' '}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-pastel-sky font-bold hover:underline"
                >
                    {isLogin ? 'Sign Up' : 'Login'}
                </button>
            </p>
        </PastelCard>

        <p className="mt-8 text-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] leading-relaxed">
            All your progress is stored in the system.<br/>
            Enter to start your evolution.
        </p>
      </motion.div>
    </div>
  );
}
