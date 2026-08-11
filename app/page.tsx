'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpen, Moon, Sparkles, Heart, Share2, ArrowLeft, Copy, Check, MessageSquare, Sun } from 'lucide-react';
import { ADHKAR_CATEGORIES } from '@/lib/data/adhkarData';
import { QUICK_PRAYER_BUTTONS, DUAS_LIST } from '@/lib/data/duasData';

export default function HomePage() {
  const [aminMainDua, setAminMainDua] = useState(false);
  const [activeQuickDua, setActiveQuickDua] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleMainDuaClick = () => {
    setAminMainDua(true);
    setTimeout(() => {
      setAminMainDua(false);
    }, 4000);
  };

  const handleQuickDuaClick = (duaText: string) => {
    setActiveQuickDua(duaText);
    setTimeout(() => {
      setActiveQuickDua(null);
    }, 3500);
  };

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
        copyLink(shareData.url);
      }
    } else {
      copyLink(shareData.url);
    }
  };

  const copyLink = (url: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const shareOnPlatform = (platform: 'whatsapp' | 'telegram' | 'facebook') => {
    const url = encodeURIComponent(typeof window !== 'undefined' ? window.location.origin : '');
    const text = encodeURIComponent('صدقة جارية عن روح نجيب محمد الغزالي رحمه الله 🤍 نسألكم الدعاء له.');
    
    let shareUrl = '';
    if (platform === 'whatsapp') shareUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
    if (platform === 'telegram') shareUrl = `https://t.me/share/url?url=${url}&text=${text}`;
    if (platform === 'facebook') shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;

    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  // Sample selected Adhkar for Home preview
  const selectedAdhkar = ADHKAR_CATEGORIES[0]?.items.slice(0, 3) || [];

  return (
    <div className="space-y-12 py-4 sm:py-6">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-[#10211D] border border-[#263C35] p-6 sm:p-10 text-center shadow-xl">
        
        {/* Subtle geometric background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#C8A96B]/10 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-5">
          
          {/* Subtle Accent Gold Line */}
          <div className="w-16 h-[1px] bg-[#C8A96B] opacity-60 mx-auto" />

          {/* Spiritual Symbol / Emblem */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#142923] border border-[#C8A96B]/40 text-[#C8A96B] shadow-md shadow-[#C8A96B]/5">
            <span className="text-2xl">🕊️</span>
          </div>

          {/* Main Title & Subtitle */}
          <div className="space-y-3">
            <h1 className="serif-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#F4F1E8] leading-tight">
              رحم الله <span className="text-[#C8A96B]">نجيب محمد الغزالي</span>
            </h1>
            <p className="text-base sm:text-lg text-[#8FAF9F] font-medium leading-relaxed max-w-xl mx-auto">
              صدقة جارية عن روحه، نسأل الله أن يتقبلها ويجعلها نورًا له في قبره ورفعة في درجاته.
            </p>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/tasbeeh"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#C8A96B] text-[#0B1714] font-bold hover:bg-[#d8b97b] transition-all shadow-lg shadow-[#C8A96B]/20 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>ابدأ الذكر</span>
            </Link>

            <Link
              href="/duas"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#142923] border border-[#C8A96B]/40 text-[#F4F1E8] hover:text-[#C8A96B] hover:border-[#C8A96B] transition-all flex items-center justify-center gap-2 font-medium"
            >
              <span>ادعُ له 🤲</span>
            </Link>
          </div>

        </div>
      </section>

      {/* QUICK ACTIONS GRID (2x2 Mobile, 4 Desktop) */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[#F4F1E8] flex items-center gap-2">
          <span className="text-[#C8A96B]">✦</span>
          <span>الخدمات والأقسام</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          
          {/* Quran Card */}
          <Link
            href="/quran"
            className="group card-hover relative p-5 rounded-2xl bg-[#142923] flex flex-col justify-between h-full"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#0B1714] border border-[#263C35] text-[#C8A96B] flex items-center justify-center text-xl group-hover:scale-105 transition-transform">
                📖
              </div>
              <div>
                <h3 className="font-semibold text-[#F4F1E8] text-base group-hover:text-[#C8A96B] transition-colors">
                  القرآن الكريم
                </h3>
                <p className="text-xs text-[#8FAF9F] mt-1">
                  قراءة السور بنية الرحمة
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#263C35]/60 flex items-center justify-between text-xs text-[#C8A96B]">
              <span>تصفح السور</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Tasbeeh Card */}
          <Link
            href="/tasbeeh"
            className="group card-hover relative p-5 rounded-2xl bg-[#142923] flex flex-col justify-between h-full"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#0B1714] border border-[#263C35] text-[#C8A96B] flex items-center justify-center text-xl group-hover:scale-105 transition-transform">
                📿
              </div>
              <div>
                <h3 className="font-semibold text-[#F4F1E8] text-base group-hover:text-[#C8A96B] transition-colors">
                  السبحة الإلكترونية
                </h3>
                <p className="text-xs text-[#8FAF9F] mt-1">
                  عداد الذكر والتسبيح
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#263C35]/60 flex items-center justify-between text-xs text-[#C8A96B]">
              <span>افتتح العداد</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Dua Card */}
          <Link
            href="/duas"
            className="group card-hover relative p-5 rounded-2xl bg-[#142923] flex flex-col justify-between h-full"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#0B1714] border border-[#263C35] text-[#C8A96B] flex items-center justify-center text-xl group-hover:scale-105 transition-transform">
                🤲
              </div>
              <div>
                <h3 className="font-semibold text-[#F4F1E8] text-base group-hover:text-[#C8A96B] transition-colors">
                  أدعية للمتوفى
                </h3>
                <p className="text-xs text-[#8FAF9F] mt-1">
                  مجموعة مختارة من الأدعية
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#263C35]/60 flex items-center justify-between text-xs text-[#C8A96B]">
              <span>عرض الأدعية</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Adhkar Card */}
          <Link
            href="/adhkar"
            className="group card-hover relative p-5 rounded-2xl bg-[#142923] flex flex-col justify-between h-full"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#0B1714] border border-[#263C35] text-[#C8A96B] flex items-center justify-center text-xl group-hover:scale-105 transition-transform">
                🌙
              </div>
              <div>
                <h3 className="font-semibold text-[#F4F1E8] text-base group-hover:text-[#C8A96B] transition-colors">
                  الأذكار اليومية
                </h3>
                <p className="text-xs text-[#8FAF9F] mt-1">
                  حصن المسلم ودعاء اليوم
                </p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#263C35]/60 flex items-center justify-between text-xs text-[#C8A96B]">
              <span>أذكار الصباح والمساء</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>

        </div>
      </section>

      {/* SECTION "لا تنسَه من دعائك 🤲" */}
      <section className="rounded-2xl bg-gradient-to-b from-[#142923] to-[#10211D] border border-[#263C35] p-6 sm:p-8 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10211D] border border-[#263C35] text-xs font-semibold text-[#C8A96B]">
          <span>🤲</span>
          <span>دعاء للمتوفى</span>
        </div>

        <h2 className="text-2xl font-bold text-[#F4F1E8]">
          لا تنسَه من دعائك 🤲
        </h2>

        <p className="font-quran text-lg sm:text-xl text-[#F4F1E8] leading-relaxed max-w-2xl mx-auto bg-[#0B1714]/60 p-5 rounded-xl border border-[#263C35]">
          «اللهم اغفر لنجيب محمد الغزالي وارحمه، وعافه واعفُ عنه، وأكرم نزله، ووسع مدخله، واجعل قبره روضةً من رياض الجنة.»
        </p>

        <div className="pt-2 flex flex-col items-center gap-3">
          <button
            onClick={handleMainDuaClick}
            className="px-8 py-3.5 rounded-full bg-[#142923] border border-[#C8A96B] text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#0B1714] font-bold transition-all shadow-md active:scale-95"
          >
            اللهم اغفر له وارحمه
          </button>

          {aminMainDua && (
            <div className="animate-fade-in text-base font-bold text-[#789B82] bg-[#10211D] px-6 py-2 rounded-full border border-[#789B82]/30">
              آمين 🤍 نسأل الله الإجابة
            </div>
          )}
        </div>
      </section>

      {/* DAILY DHIKR CARD */}
      <section className="rounded-2xl bg-[#10211D] border border-[#263C35] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-right">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8A96B]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ذكر اليوم</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#F4F1E8] font-quran">
            «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ»
          </h3>
          <p className="text-xs text-[#8FAF9F]">
            كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن.
          </p>
        </div>

        <Link
          href="/tasbeeh?preset=subhanallah_bihamdihi"
          className="shrink-0 px-6 py-3 rounded-full bg-[#C8A96B] text-[#0B1714] font-bold hover:bg-[#d8b97b] transition-all text-sm flex items-center gap-2 shadow-md"
        >
          <span>ابدأ الذكر</span>
          <ArrowLeft className="w-4 h-4" />
        </Link>
      </section>

      {/* QUICK PRAYERS ("اترك له دعوة من قلبك 🤍") */}
      <section className="space-y-4 rounded-2xl bg-[#142923] border border-[#263C35] p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#F4F1E8] flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#C8A96B]" />
            <span>اترك له دعوة من قلبك 🤍</span>
          </h2>
          <span className="text-xs text-[#8FAF9F]">اضغط للتأمين</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          {QUICK_PRAYER_BUTTONS.map((dua) => {
            const isSelected = activeQuickDua === dua;
            return (
              <button
                key={dua}
                onClick={() => handleQuickDuaClick(dua)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                  isSelected
                    ? 'bg-[#C8A96B] text-[#0B1714] border-[#C8A96B] scale-105 shadow-md'
                    : 'bg-[#10211D] text-[#F4F1E8] border-[#263C35] hover:border-[#C8A96B]/50 hover:bg-[#18322B]'
                }`}
              >
                {dua}
              </button>
            );
          })}
        </div>

        {activeQuickDua && (
          <div className="mt-3 p-3 rounded-xl bg-[#10211D] border border-[#789B82]/40 text-[#789B82] text-sm text-center font-bold animate-fade-in">
            آمين يا رب 🤲 تقبّل الله دعاءك وجعله في ميزان حسناته.
          </div>
        )}
      </section>

      {/* SHARE SECTION */}
      <section className="rounded-2xl bg-[#10211D] border border-[#263C35] p-6 sm:p-8 text-center space-y-6">
        <div className="max-w-md mx-auto space-y-2">
          <h2 className="text-xl font-bold text-[#F4F1E8]">
            شارك الموقع 🤍
          </h2>
          <p className="text-xs sm:text-sm text-[#8FAF9F]">
            ساهم في نشر الصدقة الجارية والدعاء للمرحوم نجيب محمد الغزالي ليصله أجر الذكر والدعاء.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleShare}
            className="px-5 py-2.5 rounded-full bg-[#C8A96B] text-[#0B1714] font-bold text-sm hover:bg-[#d8b97b] transition-all flex items-center gap-2 shadow-md"
          >
            <Share2 className="w-4 h-4" />
            <span>{copiedLink ? 'تم نسخ الرابط!' : 'مشاركة الموقع'}</span>
          </button>

          <button
            onClick={() => shareOnPlatform('whatsapp')}
            className="px-4 py-2.5 rounded-full bg-[#142923] border border-[#263C35] text-[#F4F1E8] hover:text-[#789B82] hover:border-[#789B82] text-sm transition-all"
          >
            واتساب
          </button>

          <button
            onClick={() => shareOnPlatform('telegram')}
            className="px-4 py-2.5 rounded-full bg-[#142923] border border-[#263C35] text-[#F4F1E8] hover:text-[#8FAF9F] hover:border-[#8FAF9F] text-sm transition-all"
          >
            تيليجرام
          </button>

          <button
            onClick={() => shareOnPlatform('facebook')}
            className="px-4 py-2.5 rounded-full bg-[#142923] border border-[#263C35] text-[#F4F1E8] hover:text-[#C8A96B] hover:border-[#C8A96B] text-sm transition-all"
          >
            فيسبوك
          </button>
        </div>
      </section>

    </div>
  );
}
