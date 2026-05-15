'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Utensils, Send, Sparkles, Scale } from 'lucide-react';
import { PastelCard, SystemButton } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';
import { cn } from '@/lib/utils';

export default function Nutrition() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Caloric intake is vital for evolution. Describe your meal or ask for a plan. 🍎' }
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
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages, agentType: 'nutrition' })
      });
      const data = await res.json();
      setMessages([...newMessages, { role: 'assistant', content: data.content }]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32 flex flex-col">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Elixir Lab</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">AI NUTRITION AGENT v2.1</p>
      </header>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <PastelCard className="bg-pastel-peach/10 flex flex-col items-center gap-1 p-4">
            <span className="text-[10px] font-bold text-gray-400">CARBS</span>
            <span className="font-black">120g</span>
        </PastelCard>
        <PastelCard className="bg-pastel-mint/10 flex flex-col items-center gap-1 p-4">
            <span className="text-[10px] font-bold text-gray-400">PROT</span>
            <span className="font-black">180g</span>
        </PastelCard>
        <PastelCard className="bg-pastel-sky/10 flex flex-col items-center gap-1 p-4">
            <span className="text-[10px] font-bold text-gray-400">FAT</span>
            <span className="font-black">65g</span>
        </PastelCard>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-4 mb-4">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("max-w-[80%] p-4 rounded-3xl", m.role === 'user' ? 'bg-pastel-peach self-end' : 'bg-white border border-gray-100 self-start shadow-sm')}
          >
            <p className="text-sm font-medium leading-relaxed">{m.content}</p>
          </motion.div>
        ))}
        {loading && (
          <div className="bg-white border border-gray-100 self-start p-4 rounded-3xl animate-pulse">
            <Sparkles size={16} className="text-pastel-peach" />
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I had 2 eggs and toast for breakfast..."
          className="flex-1 bg-white border border-gray-100 rounded-2xl px-5 py-3 focus:outline-none focus:border-pastel-peach transition-colors"
        />
        <SystemButton onClick={sendMessage} className="px-4 bg-pastel-peach hover:bg-opacity-80">
          <Send size={20} />
        </SystemButton>
      </div>

      <BottomNav />
    </div>
  );
}
