'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, Moon, Sparkles, Heart } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/quran', label: 'القرآن', icon: BookOpen },
    { href: '/adhkar', label: 'الأذكار', icon: Moon },
    { href: '/tasbeeh', label: 'السبحة', icon: Sparkles },
    { href: '/duas', label: 'الدعاء', icon: Heart },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B1714]/95 backdrop-blur-lg border-t border-[#263C35] px-2 py-2">
      <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 rounded-xl text-center transition-all min-h-[50px] ${
                isActive
                  ? 'text-[#C8A96B] bg-[#142923] border border-[#C8A96B]/30'
                  : 'text-[#B7C1BA] hover:text-[#F4F1E8] hover:bg-[#10211D]'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-[#C8A96B]' : 'text-[#8FAF9F]'}`} />
              <span className="text-[11px] font-medium leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
