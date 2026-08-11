'use client';

import { useEffect, useState, use } from 'react';
import Link from 'next/link';
import { ArrowRight, Bookmark, Plus, Minus, Play, Pause } from 'lucide-react';
import { SURAH_LIST, fetchSurahAyahs, Ayah, SurahMeta } from '@/lib/data/quranData';

export default function SurahReaderPage({ params }: { params: Promise<{ surahId: string }> }) {
  const resolvedParams = use(params);
  const surahNumber = parseInt(resolvedParams.surahId, 10) || 1;

  const surahInfo: SurahMeta = SURAH_LIST.find((s) => s.number === surahNumber) || SURAH_LIST[0];

  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<number>(24);
  const [fontFamily, setFontFamily] = useState<'quran' | 'cairo'>('quran');
  const [bookmarkedAyah, setBookmarkedAyah] = useState<number | null>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedMark = localStorage.getItem(`naguib_quran_bookmark_${surahNumber}`);
        if (savedMark) return parseInt(savedMark, 10);
      } catch (e) {
        console.error(e);
      }
    }
    return null;
  });
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioObj, setAudioObj] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const data = await fetchSurahAyahs(surahNumber);
      setAyahs(data);
      setLoading(false);
    }
    loadData();
  }, [surahNumber]);

  const handleBookmark = (ayahNumber: number) => {
    setBookmarkedAyah(ayahNumber);
    try {
      localStorage.setItem(`naguib_quran_bookmark_${surahNumber}`, ayahNumber.toString());
      localStorage.setItem('naguib_last_read_surah', surahNumber.toString());
    } catch (e) {
      console.error(e);
    }
  };

  const handleAudioToggle = () => {
    if (isPlayingAudio && audioObj) {
      audioObj.pause();
      setIsPlayingAudio(false);
      return;
    }

    // High quality full surah audio stream from Quran.com CDN
    const formattedSurahNum = String(surahNumber).padStart(3, '0');
    const audioUrl = `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaseee/${formattedSurahNum}.mp3`;

    const audio = new Audio(audioUrl);
    audio.play();
    setAudioObj(audio);
    setIsPlayingAudio(true);

    audio.onended = () => {
      setIsPlayingAudio(false);
    };
  };

  useEffect(() => {
    return () => {
      if (audioObj) {
        audioObj.pause();
      }
    };
  }, [audioObj]);

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6 space-y-6">

      {/* Top Header Controls Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#10211D] border border-[#263C35] p-4 rounded-2xl">
        
        {/* Back Link */}
        <Link
          href="/quran"
          className="flex items-center gap-2 text-sm text-[#C8A96B] hover:underline font-bold"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة لفهرس السور</span>
        </Link>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* Audio Recitation Button */}
          <button
            onClick={handleAudioToggle}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
              isPlayingAudio
                ? 'bg-[#C8A96B] text-[#0B1714] border-[#C8A96B]'
                : 'bg-[#142923] text-[#F4F1E8] border-[#263C35] hover:border-[#C8A96B]/40'
            }`}
          >
            {isPlayingAudio ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-[#C8A96B]" />}
            <span>{isPlayingAudio ? 'إيقاف التلاوة' : 'استماع للتلاوة'}</span>
          </button>

          {/* Font Size Adjusters */}
          <div className="flex items-center gap-1 bg-[#142923] p-1 rounded-full border border-[#263C35]">
            <button
              onClick={() => setFontSize(Math.min(42, fontSize + 2))}
              className="p-1.5 text-[#8FAF9F] hover:text-[#C8A96B]"
              title="تكبير الخط"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono px-1 text-[#C8A96B]">{fontSize}px</span>
            <button
              onClick={() => setFontSize(Math.max(18, fontSize - 2))}
              className="p-1.5 text-[#8FAF9F] hover:text-[#C8A96B]"
              title="تصغير الخط"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>

      {/* Surah Title Frame */}
      <div className="rounded-3xl bg-gradient-to-b from-[#142923] to-[#10211D] border border-[#263C35] p-6 sm:p-8 text-center space-y-3 shadow-xl">
        <div className="inline-block px-3 py-1 rounded-full bg-[#0B1714] text-[#C8A96B] text-xs font-semibold border border-[#263C35]">
          سورة رقم {surahInfo.number} • {surahInfo.revelationType} • {surahInfo.numberOfAyahs} آيات
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-[#F4F1E8] font-quran">
          سورة {surahInfo.name}
        </h1>

        <p className="text-xs text-[#8FAF9F]">
          نسأل الله أن يتقبل القراءة ويجعلها نورًا لروح نجيب محمد الغزالي
        </p>

        {/* Bismillah Header (Except Surah At-Tawbah 9 and Al-Fatiha 1) */}
        {surahNumber !== 9 && surahNumber !== 1 && (
          <div className="pt-4 border-t border-[#263C35]/60 font-quran text-2xl text-[#C8A96B]">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
        )}
      </div>

      {/* Reader Content Body */}
      {loading ? (
        <div className="text-center py-16 space-y-3 bg-[#10211D] rounded-3xl border border-[#263C35]">
          <div className="w-8 h-8 rounded-full border-2 border-[#C8A96B] border-t-transparent animate-spin mx-auto" />
          <p className="text-xs text-[#8FAF9F]">جاري تحميل آيات السورة الكريمة...</p>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#10211D] border border-[#263C35] p-6 sm:p-10 shadow-xl space-y-8">
          
          {/* Flowing Verses Paragraph */}
          <div
            className={`text-justify leading-[2.6] text-[#F4F1E8] ${
              fontFamily === 'quran' ? 'font-quran' : 'font-body'
            }`}
            style={{ fontSize: `${fontSize}px` }}
            dir="rtl"
          >
            {ayahs.map((ayah) => {
              const isMarked = bookmarkedAyah === ayah.numberInSurah;

              return (
                <span
                  key={ayah.numberInSurah}
                  onClick={() => handleBookmark(ayah.numberInSurah)}
                  className={`inline cursor-pointer px-1 py-0.5 rounded transition-colors group ${
                    isMarked
                      ? 'bg-[#C8A96B]/20 text-[#C8A96B] border-b-2 border-[#C8A96B]'
                      : 'hover:bg-[#142923]'
                  }`}
                  title="انقر لحفظ موضع القراءة هنا"
                >
                  {ayah.text}{' '}
                  <span className="inline-flex items-center justify-center text-sm font-semibold text-[#C8A96B] mx-1 border border-[#C8A96B]/30 rounded-full w-7 h-7 align-middle bg-[#142923]">
                    ﴿{ayah.numberInSurah}﴾
                  </span>
                </span>
              );
            })}
          </div>

          {/* Bookmark Footer Note */}
          <div className="pt-6 border-t border-[#263C35] flex items-center justify-between text-xs text-[#8FAF9F]">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#C8A96B]" />
              <span>
                {bookmarkedAyah
                  ? `العلامة المحفوظة: الآية رقم (${bookmarkedAyah})`
                  : 'انقر على أي آية أثناء القراءة لحفظ الموضع'}
              </span>
            </div>

            {bookmarkedAyah && (
              <button
                onClick={() => setBookmarkedAyah(null)}
                className="text-[#A66A6A] hover:underline"
              >
                إزالة العلامة
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
}
