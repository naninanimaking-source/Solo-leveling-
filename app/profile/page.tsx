import { getSession } from "@/lib/auth";
import { BottomNav } from "@/components/ui/BottomNav";
import { PastelCard, SystemButton } from "@/components/ui/System";
import { User, ShieldCheck, Crown, LogOut } from "lucide-react";

export default async function ProfilePage() {
  const session = await getSession();
  const user = session?.user;

  return (
    <div className="min-h-screen bg-pastel-offwhite p-6 pb-32">
      <header className="mb-10 flex flex-col items-center">
        <div className="w-24 h-24 bg-pastel-lavender rounded-3xl flex items-center justify-center mb-4 border-4 border-white shadow-xl">
            <User size={48} className="text-charcoal" />
        </div>
        <h1 className="text-2xl font-black text-gray-800 tracking-tighter uppercase">{user?.username || 'Hunter'}</h1>
        <p className="text-[10px] font-bold text-gray-400 tracking-[0.2em]">{user?.email}</p>
      </header>

      <div className="flex flex-col gap-4">
        <PastelCard className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-pastel-sky/20 flex items-center justify-center text-pastel-sky">
                    <ShieldCheck size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-700">Account Status</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{user?.isPro ? 'Pro Member' : 'Free Tier'}</p>
                </div>
            </div>
            {user?.isPro ? (
                <Crown className="text-yellow-400" />
            ) : (
                <SystemButton variant="secondary" className="text-xs py-2 px-4">UPGRADE</SystemButton>
            )}
        </PastelCard>

        <PastelCard className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-pastel-mint/20 flex items-center justify-center text-pastel-mint">
                    <User size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-700">System Code</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{user?.isAdmin ? 'Admin Access' : 'Standard User'}</p>
                </div>
            </div>
            {user?.isAdmin && <span className="text-[10px] font-black text-pastel-mint">MASTER</span>}
        </PastelCard>

        <form action="/api/auth/logout" method="POST">
            <SystemButton className="w-full mt-6 bg-red-50 text-red-400 border border-red-100 flex items-center justify-center gap-2 py-4 shadow-none">
                <LogOut size={20} />
                <span>LOGOUT FROM SYSTEM</span>
            </SystemButton>
        </form>
      </div>

      <BottomNav />
    </div>
  );
}
