'use client';
import { Home, Dumbbell, Utensils, User, Grid } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/workouts', icon: Dumbbell, label: 'Workouts' },
    { href: '/dashboard/features', icon: Grid, label: 'Modules' },
    { href: '/nutrition', icon: Utensils, label: 'Diet' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-pastel-lavender/30 px-6 py-3 pb-8 flex justify-between items-center z-50">
      {links.map(({ href, icon: Icon, label }) => {
        const isActive = pathname === href;
        return (
          <Link key={href} href={href} className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            isActive ? "text-pastel-sky" : "text-gray-400"
          )}>
            <Icon size={24} />
            <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
          </Link>
        )
      })}
    </nav>
  );
}
