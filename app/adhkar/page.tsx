'use client';

import { useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import { ADHKAR_CATEGORIES, AdhkarCategory, AdhkarItem } from '@/lib/data/adhkarData';

export default function AdhkarPage() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('sabah');
  const [progressState, setProgressState] = useState<Record<string, number>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('naguib_adhkar_progress');
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error('LocalStorage load failed:', e);
      }
    }
    return {};
  });

  // Save progress
  const saveProgress = (newProgress: Record<string, number>) => {
    setProgressState(newProgress);
    try {
      localStorage.setItem('naguib_adhkar_progress', JSON.stringify(newProgress));
    } catch (e) {
      console.error('LocalStorage save failed:', e);
    }
  };

  const handleItemClick = (item: AdhkarItem) => {
    const currentCount = progressState[item.id] || 0;
    if (currentCount < item.repeat) {
      const updated = {
        ...progressState,
        [item.id]: currentCount + 1,
      };
      saveProgress(updated);
    }
  };

  const handleResetCategory = (category: AdhkarCategory) => {
    const updated = { ...progressState };
    category.items.forEach((item) => {
      delete updated[item.id];
    });
    saveProgress(updated);
  };

  const activeCategory = ADHKAR_CATEGORIES.find((c) => c.id === activeCategoryId) || ADHKAR_CATEGORIES[0];

  const categoryCompletedCount = activeCategory.items.filter(
    (item) => (progressState[item.id] || 0) >= item.repeat
  ).length;

  return (
    <div className="space-y-8 py-4 sm:py-6">

      {/* Header */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10211D] border border-[#263C35] text-xs font-semibold text-[#C8A96B]">
          <span>🌙</span>
          <span>الأذكار اليومية</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F4F1E8]">
          أذكار الصباح والمساء
        </h1>
        <p className="text-xs sm:text-sm text-[#8FAF9F]">
          حصّن نفسك ويومك بالطاعات، ونسأل الله أن يجعل أجرها ونورها في ميزان حسنات نجيب محمد الغزالي.
        </p>
      </div>

      {/* Categories Tabs */}
      <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {ADHKAR_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategoryId(category.id)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all shrink-0 flex items-center gap-2 ${
                isActive
                  ? 'bg-[#C8A96B] text-[#0B1714] font-bold shadow-md'
                  : 'bg-[#142923] text-[#B7C1BA] border border-[#263C35] hover:text-[#F4F1E8] hover:border-[#C8A96B]/30'
              }`}
            >
              <span>{category.title}</span>
            </button>
          );
        })}
      </div>

      {/* Category Info & Progress Summary */}
      <div className="rounded-2xl bg-[#10211D] border border-[#263C35] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#F4F1E8]">
            {activeCategory.title}
          </h2>
          <p className="text-xs text-[#8FAF9F] mt-0.5">
            {activeCategory.description}
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <span className="text-xs font-medium text-[#C8A96B] bg-[#142923] px-3 py-1.5 rounded-full border border-[#263C35]">
            المكتمل: {categoryCompletedCount} / {activeCategory.items.length}
          </span>

          <button
            onClick={() => handleResetCategory(activeCategory)}
            className="text-xs text-[#8FAF9F] hover:text-[#C8A96B] flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#142923] border border-[#263C35] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة التعيين</span>
          </button>
        </div>
      </div>

      {/* Adhkar Items List */}
      <div className="space-y-4">
        {activeCategory.items.map((item) => {
          const currentCount = progressState[item.id] || 0;
          const isDone = currentCount >= item.repeat;

          return (
            <div
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`cursor-pointer rounded-2xl p-5 sm:p-6 transition-all border select-none ${
                isDone
                  ? 'bg-[#10211D]/80 border-[#789B82]/50 text-[#8FAF9F]'
                  : 'bg-[#142923] border-[#263C35] hover:border-[#C8A96B]/50 hover:bg-[#18322B]'
              }`}
            >
              <div className="space-y-4">
                
                {/* Adhkar Arabic Text */}
                <p className={`font-quran text-lg sm:text-xl leading-relaxed ${isDone ? 'line-through text-[#8FAF9F]/80' : 'text-[#F4F1E8]'}`}>
                  «{item.text}»
                </p>

                {/* Blessing or Reference */}
                {(item.blessing || item.reference) && (
                  <div className="text-xs text-[#C8A96B] bg-[#10211D] p-3 rounded-xl border border-[#263C35]/60 space-y-1">
                    {item.blessing && <p>• {item.blessing}</p>}
                    {item.reference && <p className="text-[#8FAF9F] text-[11px]">المصدر: {item.reference}</p>}
                  </div>
                )}

                {/* Counter & Action Controls */}
                <div className="pt-2 border-t border-[#263C35]/60 flex items-center justify-between">
                  
                  {/* Status Badge */}
                  {isDone ? (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#789B82]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>تمت قراءتها</span>
                    </div>
                  ) : (
                    <span className="text-xs text-[#8FAF9F]">
                      انقر للتكرار ({currentCount} من {item.repeat})
                    </span>
                  )}

                  {/* Repeat Pill / Button */}
                  <div className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                    isDone
                      ? 'bg-[#789B82]/20 text-[#789B82] border border-[#789B82]/30'
                      : 'bg-[#C8A96B] text-[#0B1714] shadow-sm'
                  }`}>
                    {isDone ? 'اكتمل' : `${item.repeat - currentCount} متبقي`}
                  </div>

                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
