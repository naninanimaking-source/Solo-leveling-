'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Send, Sparkles } from 'lucide-react';
import { PastelCard, SystemButton } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';
import { cn } from '@/lib/utils';

export default function Workouts() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Greeting, Hunter. Ready to design your training regimen? I have 1000+ exercises at your disposal. ⚔️' }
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
        body: JSON.stringify({ messages: newMessages, agentType: 'workout' })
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
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Shadow Training</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">AI WORKOUT AGENT v4.2</p>
      </header>

      <div className="flex-1 overflow-y-auto flex flex-col gap-4 mb-4">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={cn("max-w-[80%] p-4 rounded-3xl", m.role === 'user' ? 'bg-pastel-sky self-end' : 'bg-white border border-gray-100 self-start shadow-sm')}
          >
            <p className="text-sm font-medium leading-relaxed">{m.content}</p>
          </motion.div>
        ))}
        {loading && (
          <div className="bg-white border border-gray-100 self-start p-4 rounded-3xl animate-pulse">
            <Sparkles size={16} className="text-pastel-lavender" />
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I want to focus on shoulders today..."
          className="flex-1 bg-white border border-gray-100 rounded-2xl px-5 py-3 focus:outline-none focus:border-pastel-lavender transition-colors"
        />
        <SystemButton onClick={sendMessage} className="px-4">
          <Send size={20} />
        </SystemButton>
      </div>

      <BottomNav />
    </div>
  );
}
