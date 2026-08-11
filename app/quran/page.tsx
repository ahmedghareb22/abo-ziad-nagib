'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, BookOpen, Star, Sparkles, ArrowLeft } from 'lucide-react';
import { SURAH_LIST, SurahMeta } from '@/lib/data/quranData';

export default function QuranIndexPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'revered' | 'Meccan' | 'Medinan'>('all');

  const filteredSurahs = SURAH_LIST.filter((surah) => {
    // Search matching
    const matchesSearch =
      surah.name.includes(searchQuery.trim()) ||
      surah.englishName.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      surah.number.toString() === searchQuery.trim();

    if (!matchesSearch) return false;

    // Category filter
    if (activeFilter === 'revered') return surah.isReveredForDeceased;
    if (activeFilter === 'Meccan') return surah.revelationType === 'مكية' || surah.revelationType === 'Meccan';
    if (activeFilter === 'Medinan') return surah.revelationType === 'مدنية' || surah.revelationType === 'Medinan';

    return true;
  });

  return (
    <div className="space-y-8 py-4 sm:py-6">

      {/* Header */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10211D] border border-[#263C35] text-xs font-semibold text-[#C8A96B]">
          <span>📖</span>
          <span>القرآن الكريم</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F4F1E8]">
          فهرس السور القرآنية
        </h1>
        <p className="text-xs sm:text-sm text-[#8FAF9F]">
          اقرأ ما تيسّر من القرآن الكريم واجعل ثواب تلاوته ونوره في ميزان حسنات نجيب محمد الغزالي.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="space-y-4 max-w-3xl mx-auto">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FAF9F]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم السورة أو رقمها (مثل: يس، الملك، 36...)"
            className="w-full pl-4 pr-12 py-3.5 rounded-2xl bg-[#10211D] border border-[#263C35] text-[#F4F1E8] placeholder-[#8FAF9F]/60 text-sm focus:outline-none focus:border-[#C8A96B] transition-colors"
          />
        </div>

        {/* Filter Badges */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              activeFilter === 'all'
                ? 'bg-[#C8A96B] text-[#0B1714] font-bold'
                : 'bg-[#142923] text-[#B7C1BA] border border-[#263C35]'
            }`}
          >
            جميع السور (114)
          </button>

          <button
            onClick={() => setActiveFilter('revered')}
            className={`px-4 py-2 rounded-full font-medium transition-all flex items-center gap-1.5 ${
              activeFilter === 'revered'
                ? 'bg-[#C8A96B] text-[#0B1714] font-bold'
                : 'bg-[#142923] text-[#C8A96B] border border-[#C8A96B]/40'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>سورٌ مأثورة للمتوفى</span>
          </button>

          <button
            onClick={() => setActiveFilter('Meccan')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              activeFilter === 'Meccan'
                ? 'bg-[#C8A96B] text-[#0B1714] font-bold'
                : 'bg-[#142923] text-[#B7C1BA] border border-[#263C35]'
            }`}
          >
            مكية
          </button>

          <button
            onClick={() => setActiveFilter('Medinan')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              activeFilter === 'Medinan'
                ? 'bg-[#C8A96B] text-[#0B1714] font-bold'
                : 'bg-[#142923] text-[#B7C1BA] border border-[#263C35]'
            }`}
          >
            مدنية
          </button>
        </div>

      </div>

      {/* Surah List Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {filteredSurahs.map((surah) => (
          <Link
            key={surah.number}
            href={`/quran/${surah.number}`}
            className="group p-4 sm:p-5 rounded-2xl bg-[#142923] border border-[#263C35] hover:border-[#C8A96B]/60 hover:bg-[#18322B] transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              {/* Surah Number Badge */}
              <div className="w-11 h-11 rounded-xl bg-[#10211D] border border-[#263C35] text-[#C8A96B] font-bold text-sm flex items-center justify-center shrink-0 group-hover:border-[#C8A96B]">
                {surah.number}
              </div>

              {/* Surah Details */}
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-[#F4F1E8] text-base group-hover:text-[#C8A96B] transition-colors">
                    سورة {surah.name}
                  </h2>
                  {surah.isReveredForDeceased && (
                    <span className="text-xs text-[#C8A96B]" title="مأثورة للمتوفى">
                      ★
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-[#8FAF9F]">
                  <span>{surah.revelationType}</span>
                  <span>•</span>
                  <span>{surah.numberOfAyahs} آية</span>
                </div>
              </div>
            </div>

            <ArrowLeft className="w-4 h-4 text-[#8FAF9F] group-hover:text-[#C8A96B] group-hover:-translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>

      {filteredSurahs.length === 0 && (
        <div className="text-center py-12 space-y-3 bg-[#10211D] rounded-2xl border border-[#263C35]">
          <BookOpen className="w-8 h-8 text-[#8FAF9F] mx-auto" />
          <p className="text-sm text-[#F4F1E8]">
            لم يتم العثور على أي سورة تتطابق مع البحث.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
            }}
            className="text-xs text-[#C8A96B] underline"
          >
            إعادة تعيين البحث
          </button>
        </div>
      )}

    </div>
  );
}
