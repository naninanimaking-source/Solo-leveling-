'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { SystemButton, PastelCard } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';
import { cn } from '@/lib/utils';

export default function AdminAgentPage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Sovereign System initialized. How shall we evolve the network today? 🌐' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input || loading) return;
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      const data = await res.json();
      setMessages([...newMessages, { role: 'assistant', content: data.content || data.error }]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-pastel-lavender p-6 pb-32 flex flex-col font-mono">
      <header className="mb-8 border-b border-pastel-lavender/20 pb-4">
        <h1 className="text-2xl font-black tracking-tighter uppercase text-white flex items-center gap-3">
            <Sparkles className="text-pastel-sky" />
            Admin Intelligence
        </h1>
        <p className="text-[10px] font-bold text-pastel-sky/60 tracking-[0.3em] mt-1">SOVEREIGN AGENT v9.0</p>
      </header>

      <div className="flex-1 overflow-y-auto flex flex-col gap-6 mb-6 px-2 text-white">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex flex-col", m.role === 'user' ? 'items-end' : 'items-start')}
          >
            <span className="text-[8px] font-bold uppercase tracking-widest mb-1 opacity-40">{m.role}</span>
            <div className={cn("p-4 rounded-2xl max-w-[90%] border", m.role === 'user' ? 'bg-pastel-sky/10 border-pastel-sky/30 text-white' : 'bg-gray-800 border-pastel-lavender/20 text-pastel-lavender')}>
                <p className="text-xs leading-relaxed">{m.content}</p>
            </div>
          </motion.div>
        ))}
        {loading && <div className="text-pastel-sky text-[10px] animate-pulse">PROCESSING DATA...</div>}
      </div>

      <div className="flex gap-2 bg-gray-800 p-2 rounded-2xl border border-pastel-lavender/10">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="QUERY USER GROWTH..."
          className="flex-1 bg-transparent border-none px-4 py-2 text-xs focus:ring-0 text-white"
        />
        <SystemButton onClick={sendMessage} className="py-2 px-6 bg-pastel-sky text-gray-900 font-bold text-[10px]">
            EXECUTE
        </SystemButton>
      </div>

      <BottomNav />
    </div>
  );
}

export const dynamic = 'force-dynamic';
