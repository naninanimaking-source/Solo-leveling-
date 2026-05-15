'use client';
import { useState } from 'react';
import { Book, Save, Calendar } from 'lucide-react';
import { PastelCard, SystemButton } from '@/components/ui/System';
import { BottomNav } from '@/components/ui/BottomNav';

export default function Journal() {
  const [content, setContent] = useState('');

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Memory Sync</h1>
        <p className="text-xs font-bold text-gray-400 tracking-widest">DAILY JOURNAL</p>
      </header>

      <PastelCard className="min-h-[400px] flex flex-col gap-4">
        <div className="flex items-center gap-2 text-pastel-lavender mb-2">
            <Calendar size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{new Date().toDateString()}</span>
        </div>
        <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Reflection on today's evolution..."
            className="flex-1 w-full bg-transparent border-none focus:ring-0 text-gray-700 leading-relaxed resize-none"
        />
        <SystemButton className="w-full">
            <div className="flex items-center justify-center gap-2">
                <Save size={18} />
                <span>SYNC MEMORY</span>
            </div>
        </SystemButton>
      </PastelCard>

      <BottomNav />
    </div>
  );
}
