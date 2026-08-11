'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, Sparkles, BookOpen, Edit2, Save, Share2 } from 'lucide-react';

export default function AboutPage() {
  const defaultTribute = `رحم الله الفقيد العزيز نجيب محمد الغزالي رحمةً واسعة، وغفر له، وأسكنه الفردوس الأعلى من الجنة. 

كان رحمه الله صاحب خُلقٍ كريم، وطيبةِ قلب، وسيرةٍ عطرة بين أهله وأصحابه وكل من عرفه. نسأل الله العظيم أن ينور له في قبره، ويوسّع له فيه، ويجعله روضة من رياض الجنة.

تم إنشاء هذا الموقع ليكون صدقةً جاريةً ينقطع بها الأجل ولا ينقطع بها عمله الصالح، وليكون باباً متصلاً لكل من أحبه ليدعو له ويقرأ القرآن وينال أجر الذكر والدعاء.`;

  const [tributeText, setTributeText] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('naguib_about_tribute');
        if (saved) return saved;
      } catch (e) {
        console.error(e);
      }
    }
    return defaultTribute;
  });

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [prayed, setPrayed] = useState<boolean>(false);

  const handleSaveTribute = () => {
    setIsEditing(false);
    try {
      localStorage.setItem('naguib_about_tribute', tributeText);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-4 sm:py-6 space-y-8">

      {/* Hero Memorial Card */}
      <div className="rounded-3xl bg-gradient-to-b from-[#142923] via-[#10211D] to-[#142923] border border-[#263C35] p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#C8A96B]/10 via-transparent to-transparent pointer-events-none" />

        {/* Memorial Frame / Avatar Placeholder */}
        <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#10211D] border-2 border-[#C8A96B] mx-auto flex items-center justify-center text-3xl text-[#C8A96B] shadow-xl gold-glow">
          🕊️
        </div>

        <div className="space-y-2 relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#F4F1E8]">
            نجيب محمد الغزالي
          </h1>
          <p className="text-sm sm:text-base text-[#C8A96B] font-medium">
            رحمه الله رحمةً واسعة وجعل مثواه الجنة 🤍
          </p>
        </div>

        {/* Quick Prayer Action */}
        <div className="pt-2 relative z-10">
          <button
            onClick={() => {
              setPrayed(true);
              setTimeout(() => setPrayed(false), 4000);
            }}
            className="px-8 py-3 rounded-full bg-[#C8A96B] text-[#0B1714] font-bold text-sm hover:bg-[#d8b97b] transition-all shadow-md active:scale-95"
          >
            {prayed ? 'آمين يا رب العالمين 🤲' : 'اللهم اغفر له وارحمه 🤲'}
          </button>
        </div>

      </div>

      {/* Biography & Family Tribute */}
      <div className="rounded-2xl bg-[#10211D] border border-[#263C35] p-6 sm:p-8 space-y-4">
        
        <div className="flex items-center justify-between border-b border-[#263C35] pb-3">
          <h2 className="text-lg font-bold text-[#F4F1E8] flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#C8A96B]" />
            <span>نبذة وذكرى</span>
          </h2>

          <button
            onClick={() => {
              if (isEditing) handleSaveTribute();
              else setIsEditing(true);
            }}
            className="text-xs text-[#8FAF9F] hover:text-[#C8A96B] flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#142923] border border-[#263C35] transition-colors"
          >
            {isEditing ? <Save className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
            <span>{isEditing ? 'حفظ التعديل' : 'تعديل النبذة'}</span>
          </button>
        </div>

        {isEditing ? (
          <div className="space-y-3">
            <textarea
              value={tributeText}
              onChange={(e) => setTributeText(e.target.value)}
              rows={8}
              className="w-full p-4 rounded-xl bg-[#0B1714] border border-[#263C35] text-[#F4F1E8] text-sm focus:outline-none focus:border-[#C8A96B] leading-relaxed"
              placeholder="اكتب هنا كلمتك عن الفقيد أو سيرته..."
            />
            <p className="text-xs text-[#8FAF9F]">
              يتم حفظ التعديل محلياً في جهازك.
            </p>
          </div>
        ) : (
          <div className="text-sm sm:text-base text-[#B7C1BA] leading-relaxed whitespace-pre-line font-body">
            {tributeText}
          </div>
        )}

      </div>

      {/* Purpose of the Website (فكرة الصدقة الجارية) */}
      <div className="rounded-2xl bg-[#142923] border border-[#263C35] p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-[#F4F1E8] flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#C8A96B]" />
          <span>عن فكرة هذا الموقع</span>
        </h2>

        <p className="text-sm text-[#B7C1BA] leading-relaxed">
          هذا الموقع موقعٌ خاصٌ ومستقلٌ صُمم بالكامل ليكون **صدقةً جاريةً عن روح المرحوم نجيب محمد الغزالي**. 
          يحتوي على القرآن الكريم، والأذكار المأثورة، والسبحة الإلكترونية، والأدعية المستجابة ليتمكن الأهل والأصدقاء وكل زائر من قراءة القرآن والذكر والدعاء له في أي وقت ومن أي مكان.
        </p>

        <div className="pt-3 border-t border-[#263C35] flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#8FAF9F]">
            نسأل الله عز وجل أن يتقبل هذا العمل خالصاً لوجهه الكريم.
          </span>

          <Link
            href="/tasbeeh"
            className="text-xs font-bold text-[#C8A96B] hover:underline"
          >
            الانتقال للسبحة والذكر ←
          </Link>
        </div>
      </div>

    </div>
  );
}
