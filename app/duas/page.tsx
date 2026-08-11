'use client';

import { useState } from 'react';
import { Heart, Copy, Check, Sparkles, Share2, MessageSquare } from 'lucide-react';
import { DUA_CATEGORIES, DUAS_LIST, DuaItem } from '@/lib/data/duasData';

export default function DuasPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [aminState, setAminState] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleAmin = (duaId: string) => {
    setAminState((prev) => ({ ...prev, [duaId]: true }));
    setTimeout(() => {
      setAminState((prev) => ({ ...prev, [duaId]: false }));
    }, 4000);
  };

  const handleCopy = (dua: DuaItem) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`${dua.text}\n\n(صدقة جارية عن روح نجيب محمد الغزالي)`);
      setCopiedId(dua.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const filteredDuas = DUAS_LIST.filter(
    (d) => activeCategory === 'all' || d.category === activeCategory
  );

  return (
    <div className="space-y-8 py-4 sm:py-6">

      {/* Header */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10211D] border border-[#263C35] text-xs font-semibold text-[#C8A96B]">
          <span>🤲</span>
          <span>أدعية مأثورة</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F4F1E8]">
          أدعية لنجيب محمد الغزالي
        </h1>
        <p className="text-xs sm:text-sm text-[#8FAF9F]">
          ادعُ للمرحوم نجيب محمد الغزالي بما فتح الله عليك من خيري الدنيا والآخرة، والدعاء بظهر الغيب مستجاب.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2.5 rounded-full font-medium transition-all ${
            activeCategory === 'all'
              ? 'bg-[#C8A96B] text-[#0B1714] font-bold shadow-md'
              : 'bg-[#142923] text-[#B7C1BA] border border-[#263C35] hover:text-[#F4F1E8]'
          }`}
        >
          جميع الأدعية ({DUAS_LIST.length})
        </button>

        {DUA_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2.5 rounded-full font-medium transition-all shrink-0 ${
              activeCategory === cat.id
                ? 'bg-[#C8A96B] text-[#0B1714] font-bold shadow-md'
                : 'bg-[#142923] text-[#B7C1BA] border border-[#263C35] hover:text-[#F4F1E8]'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Duas Cards Grid */}
      <div className="space-y-4">
        {filteredDuas.map((dua) => {
          const isAmin = aminState[dua.id];
          const isCopied = copiedId === dua.id;

          return (
            <div
              key={dua.id}
              className="rounded-2xl bg-[#142923] border border-[#263C35] p-6 space-y-4 shadow-lg hover:border-[#C8A96B]/40 transition-all"
            >
              <div className="space-y-2">
                <p className="font-quran text-lg sm:text-xl text-[#F4F1E8] leading-relaxed">
                  «{dua.text}»
                </p>

                {dua.source && (
                  <p className="text-xs text-[#8FAF9F]">المصدر: {dua.source}</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#263C35]/60 flex items-center justify-between">
                
                {/* Amin Button */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleAmin(dua.id)}
                    className="px-5 py-2 rounded-full bg-[#10211D] border border-[#C8A96B]/40 text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#0B1714] font-bold text-xs transition-all shadow-sm active:scale-95 flex items-center gap-1.5"
                  >
                    <span>آمين يا رب 🤲</span>
                  </button>

                  {isAmin && (
                    <span className="text-xs font-bold text-[#789B82] animate-fade-in">
                      تقبّل الله دعاءك 🤍
                    </span>
                  )}
                </div>

                {/* Copy Button */}
                <button
                  onClick={() => handleCopy(dua)}
                  className="p-2 rounded-full bg-[#10211D] border border-[#263C35] text-[#8FAF9F] hover:text-[#C8A96B] transition-colors"
                  title="نسخ النص"
                >
                  {isCopied ? <Check className="w-4 h-4 text-[#789B82]" /> : <Copy className="w-4 h-4" />}
                </button>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
