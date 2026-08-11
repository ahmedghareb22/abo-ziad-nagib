'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Share2, Heart, BookOpen, Moon, Sparkles, User, Home } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);

  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/quran', label: 'القرآن', icon: BookOpen },
    { href: '/adhkar', label: 'الأذكار', icon: Moon },
    { href: '/tasbeeh', label: 'السبحة', icon: Sparkles },
    { href: '/duas', label: 'الدعاء', icon: Heart },
    { href: '/about', label: 'عن نجيب', icon: User },
  ];

  const handleShare = async () => {
    const shareData = {
      title: 'صدقة جارية عن روح نجيب محمد الغزالي 🤍',
      text: 'صدقة جارية عن روح نجيب محمد الغزالي رحمه الله 🤍 نسألكم الدعاء له بالرحمة والمغفرة.',
      url: typeof window !== 'undefined' ? window.location.origin : '',
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled or share failed, fallback to copy
        copyToClipboard(shareData.url);
      }
    } else {
      copyToClipboard(shareData.url);
    }
  };

  const copyToClipboard = (text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B1714]/90 backdrop-blur-md border-b border-[#263C35]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-[#142923] border border-[#C8A96B]/30 flex items-center justify-center text-[#C8A96B] group-hover:border-[#C8A96B] transition-colors">
            <span className="text-lg">🕊️</span>
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold text-[#F4F1E8] group-hover:text-[#C8A96B] transition-colors">
              نجيب محمد الغزالي
            </span>
            <span className="text-xs text-[#8FAF9F]">صدقة جارية عن روحه</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#10211D] px-3 py-1.5 rounded-full border border-[#263C35]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#142923] text-[#C8A96B] border border-[#C8A96B]/40 shadow-sm'
                    : 'text-[#B7C1BA] hover:text-[#F4F1E8] hover:bg-[#142923]/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C8A96B]' : 'text-[#8FAF9F]'}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Share Button Header */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#142923] border border-[#C8A96B]/40 text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#0B1714] transition-all text-xs sm:text-sm font-medium"
            title="شارك الموقع"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">{copied ? 'تم نسخ الرابط' : 'شارك الموقع'}</span>
            <span className="sm:hidden">{copied ? 'تم' : 'مشاركة'}</span>
          </button>
        </div>

      </div>
    </header>
  );
}
