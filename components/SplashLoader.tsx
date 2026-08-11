'use client';

import { useEffect, useState } from 'react';

export default function SplashLoader() {
  const [show, setShow] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const hasSeen = sessionStorage.getItem('naguib_splash_shown');
      return !hasSeen;
    }
    return true;
  });

  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!show) return;

    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => {
        setShow(false);
        try {
          sessionStorage.setItem('naguib_splash_shown', 'true');
        } catch (e) {
          console.error(e);
        }
      }, 500);
    }, 1200);

    return () => clearTimeout(timer);
  }, [show]);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B1714] text-[#F4F1E8] px-4 transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="space-y-4 text-center animate-fade-in max-w-sm mx-auto">
        {/* Minimal Islamic Crescent / Dove */}
        <div className="w-16 h-16 rounded-full bg-[#142923] border border-[#C8A96B]/50 flex items-center justify-center mx-auto text-2xl text-[#C8A96B] shadow-lg shadow-[#C8A96B]/5">
          🕊️
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-[#F4F1E8] tracking-wide">
            نجيب محمد الغزالي
          </h1>
          <p className="text-sm text-[#C8A96B] font-medium">
            صدقة جارية عن روحه الطاهرة
          </p>
        </div>

        <p className="text-xs text-[#8FAF9F] pt-2 border-t border-[#263C35]/60">
          رحمه الله رحمةً واسعة 🤍
        </p>
      </div>
    </div>
  );
}
