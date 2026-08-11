export interface SurahMeta {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan' | 'مكية' | 'مدنية';
  isReveredForDeceased?: boolean;
}

export interface Ayah {
  number: number;
  numberInSurah: number;
  text: string;
  audio?: string;
  juz?: number;
}

export interface FullSurah extends SurahMeta {
  ayahs: Ayah[];
}

export const SURAH_LIST: SurahMeta[] = [
  { number: 1, name: 'الفاتحة', englishName: 'Al-Fatiha', numberOfAyahs: 7, revelationType: 'مكية', isReveredForDeceased: true },
  { number: 2, name: 'البقرة', englishName: 'Al-Baqarah', numberOfAyahs: 286, revelationType: 'مدنية', isReveredForDeceased: true },
  { number: 3, name: 'آل عمران', englishName: 'Aal-E-Imran', numberOfAyahs: 200, revelationType: 'مدنية' },
  { number: 4, name: 'النساء', englishName: 'An-Nisa', numberOfAyahs: 176, revelationType: 'مدنية' },
  { number: 5, name: 'المائدة', englishName: 'Al-Ma\'idah', numberOfAyahs: 120, revelationType: 'مدنية' },
  { number: 6, name: 'الأنعام', englishName: 'Al-An\'am', numberOfAyahs: 165, revelationType: 'مكية' },
  { number: 7, name: 'الأعراف', englishName: 'Al-A\'raf', numberOfAyahs: 206, revelationType: 'مكية' },
  { number: 8, name: 'الأنفال', englishName: 'Al-Anfal', numberOfAyahs: 75, revelationType: 'مدنية' },
  { number: 9, name: 'التوبة', englishName: 'At-Tawbah', numberOfAyahs: 129, revelationType: 'مدنية' },
  { number: 10, name: 'يونس', englishName: 'Yunus', numberOfAyahs: 109, revelationType: 'مكية' },
  { number: 11, name: 'هود', englishName: 'Hud', numberOfAyahs: 123, revelationType: 'مكية' },
  { number: 12, name: 'يوسف', englishName: 'Yusuf', numberOfAyahs: 111, revelationType: 'مكية' },
  { number: 13, name: 'الرعد', englishName: 'Ar-Ra\'d', numberOfAyahs: 43, revelationType: 'مدنية' },
  { number: 14, name: 'إبراهيم', englishName: 'Ibrahim', numberOfAyahs: 52, revelationType: 'مكية' },
  { number: 15, name: 'الحجر', englishName: 'Al-Hijr', numberOfAyahs: 99, revelationType: 'مكية' },
  { number: 16, name: 'النحل', englishName: 'An-Nahl', numberOfAyahs: 128, revelationType: 'مكية' },
  { number: 17, name: 'الإسراء', englishName: 'Al-Isra', numberOfAyahs: 111, revelationType: 'مكية' },
  { number: 18, name: 'الكهف', englishName: 'Al-Kahf', numberOfAyahs: 110, revelationType: 'مكية', isReveredForDeceased: true },
  { number: 19, name: 'مريم', englishName: 'Maryam', numberOfAyahs: 98, revelationType: 'مكية' },
  { number: 20, name: 'طه', englishName: 'Taha', numberOfAyahs: 135, revelationType: 'مكية' },
  { number: 21, name: 'الأنبياء', englishName: 'Al-Anbiya', numberOfAyahs: 112, revelationType: 'مكية' },
  { number: 22, name: 'الحج', englishName: 'Al-Hajj', numberOfAyahs: 78, revelationType: 'مدنية' },
  { number: 23, name: 'المؤمنون', englishName: 'Al-Mu\'minun', numberOfAyahs: 118, revelationType: 'مكية' },
  { number: 24, name: 'النور', englishName: 'An-Nur', numberOfAyahs: 64, revelationType: 'مدنية' },
  { number: 25, name: 'الفرقان', englishName: 'Al-Furqan', numberOfAyahs: 77, revelationType: 'مكية' },
  { number: 26, name: 'الشعراء', englishName: 'Ash-Shu\'ara', numberOfAyahs: 227, revelationType: 'مكية' },
  { number: 27, name: 'النمل', englishName: 'An-Naml', numberOfAyahs: 93, revelationType: 'مكية' },
  { number: 28, name: 'القصص', englishName: 'Al-Qasas', numberOfAyahs: 88, revelationType: 'مكية' },
  { number: 29, name: 'العنكبوت', englishName: 'Al-\'Ankabut', numberOfAyahs: 69, revelationType: 'مكية' },
  { number: 30, name: 'الروم', englishName: 'Ar-Rum', numberOfAyahs: 60, revelationType: 'مكية' },
  { number: 31, name: 'لقمان', englishName: 'Luqman', numberOfAyahs: 34, revelationType: 'مكية' },
  { number: 32, name: 'السجدة', englishName: 'As-Sajdah', numberOfAyahs: 30, revelationType: 'مكية' },
  { number: 33, name: 'الأحزاب', englishName: 'Al-Ahzab', numberOfAyahs: 73, revelationType: 'مدنية' },
  { number: 34, name: 'سبأ', englishName: 'Saba', numberOfAyahs: 54, revelationType: 'مكية' },
  { number: 35, name: 'فاطر', englishName: 'Fatir', numberOfAyahs: 45, revelationType: 'مكية' },
  { number: 36, name: 'يس', englishName: 'Ya-Sin', numberOfAyahs: 83, revelationType: 'مكية', isReveredForDeceased: true },
  { number: 37, name: 'الصافات', englishName: 'As-Saffat', numberOfAyahs: 182, revelationType: 'مكية' },
  { number: 38, name: 'ص', englishName: 'Sad', numberOfAyahs: 88, revelationType: 'مكية' },
  { number: 39, name: 'الزمر', englishName: 'Az-Zumar', numberOfAyahs: 75, revelationType: 'مكية' },
  { number: 40, name: 'غافر', englishName: 'Ghafir', numberOfAyahs: 85, revelationType: 'مكية' },
  { number: 41, name: 'فصلت', englishName: 'Fussilat', numberOfAyahs: 54, revelationType: 'مكية' },
  { number: 42, name: 'الشورى', englishName: 'Ash-Shura', numberOfAyahs: 53, revelationType: 'مكية' },
  { number: 43, name: 'الزخرف', englishName: 'Az-Zukhruf', numberOfAyahs: 89, revelationType: 'مكية' },
  { number: 44, name: 'الدخان', englishName: 'Ad-Dukhan', numberOfAyahs: 59, revelationType: 'مكية' },
  { number: 45, name: 'الجاثية', englishName: 'Al-Jathiyah', numberOfAyahs: 37, revelationType: 'مكية' },
  { number: 46, name: 'الأحقاف', englishName: 'Al-Ahqaf', numberOfAyahs: 35, revelationType: 'مكية' },
  { number: 47, name: 'محمد', englishName: 'Muhammad', numberOfAyahs: 38, revelationType: 'مدنية' },
  { number: 48, name: 'الفتح', englishName: 'Al-Fath', numberOfAyahs: 29, revelationType: 'مدنية' },
  { number: 49, name: 'الحجرات', englishName: 'Al-Hujurat', numberOfAyahs: 18, revelationType: 'مدنية' },
  { number: 50, name: 'ق', englishName: 'Qaf', numberOfAyahs: 45, revelationType: 'مكية' },
  { number: 51, name: 'الذاريات', englishName: 'Adh-Dhariyat', numberOfAyahs: 60, revelationType: 'مكية' },
  { number: 52, name: 'الطور', englishName: 'At-Tur', numberOfAyahs: 49, revelationType: 'مكية' },
  { number: 53, name: 'النجم', englishName: 'An-Najm', numberOfAyahs: 62, revelationType: 'مكية' },
  { number: 54, name: 'القمر', englishName: 'Al-Qamar', numberOfAyahs: 55, revelationType: 'مكية' },
  { number: 55, name: 'الرحمن', englishName: 'Ar-Rahman', numberOfAyahs: 78, revelationType: 'مدنية', isReveredForDeceased: true },
  { number: 56, name: 'الواقعة', englishName: 'Al-Waqi\'ah', numberOfAyahs: 96, revelationType: 'مكية', isReveredForDeceased: true },
  { number: 57, name: 'الحديد', englishName: 'Al-Hadid', numberOfAyahs: 29, revelationType: 'مدنية' },
  { number: 58, name: 'المجادلة', englishName: 'Al-Mujadila', numberOfAyahs: 22, revelationType: 'مدنية' },
  { number: 59, name: 'الحشر', englishName: 'Al-Hashr', numberOfAyahs: 24, revelationType: 'مدنية' },
  { number: 60, name: 'الممتحنة', englishName: 'Al-Mumtahanah', numberOfAyahs: 13, revelationType: 'مدنية' },
  { number: 61, name: 'الصف', englishName: 'As-Saff', numberOfAyahs: 14, revelationType: 'مدنية' },
  { number: 62, name: 'الجمعة', englishName: 'Al-Jumu\'ah', numberOfAyahs: 11, revelationType: 'مدنية' },
  { number: 63, name: 'المنافقون', englishName: 'Al-Munafiqun', numberOfAyahs: 11, revelationType: 'مدنية' },
  { number: 64, name: 'التغابن', englishName: 'At-Taghabun', numberOfAyahs: 18, revelationType: 'مدنية' },
  { number: 65, name: 'الطلاق', englishName: 'At-Talaq', numberOfAyahs: 12, revelationType: 'مدنية' },
  { number: 66, name: 'التحريم', englishName: 'At-Tahrim', numberOfAyahs: 12, revelationType: 'مدنية' },
  { number: 67, name: 'الملك', englishName: 'Al-Mulk', numberOfAyahs: 30, revelationType: 'مكية', isReveredForDeceased: true },
  { number: 68, name: 'القلم', englishName: 'Al-Qalam', numberOfAyahs: 52, revelationType: 'مكية' },
  { number: 69, name: 'الحاقة', englishName: 'Al-Haqqah', numberOfAyahs: 52, revelationType: 'مكية' },
  { number: 70, name: 'المعارج', englishName: 'Al-Ma\'arij', numberOfAyahs: 44, revelationType: 'مكية' },
  { number: 71, name: 'نوح', englishName: 'Nuh', numberOfAyahs: 28, revelationType: 'مكية' },
  { number: 72, name: 'الجن', englishName: 'Al-Jinn', numberOfAyahs: 28, revelationType: 'مكية' },
  { number: 73, name: 'المزمل', englishName: 'Al-Muzzammil', numberOfAyahs: 20, revelationType: 'مكية' },
  { number: 74, name: 'المدثر', englishName: 'Al-Muddaththir', numberOfAyahs: 56, revelationType: 'مكية' },
  { number: 75, name: 'القيامة', englishName: 'Al-Qiyamah', numberOfAyahs: 40, revelationType: 'مكية' },
  { number: 76, name: 'الإنسان', englishName: 'Al-Insan', numberOfAyahs: 31, revelationType: 'مدنية' },
  { number: 77, name: 'المرسلات', englishName: 'Al-Mursalat', numberOfAyahs: 50, revelationType: 'مكية' },
  { number: 78, name: 'النبأ', englishName: 'An-Naba', numberOfAyahs: 40, revelationType: 'مكية' },
  { number: 79, name: 'النازعات', englishName: 'An-Nazi\'at', numberOfAyahs: 46, revelationType: 'مكية' },
  { number: 80, name: 'عبس', englishName: '\'Abasa', numberOfAyahs: 42, revelationType: 'مكية' },
  { number: 81, name: 'التكوير', englishName: 'At-Takwir', numberOfAyahs: 29, revelationType: 'مكية' },
  { number: 82, name: 'الانفطار', englishName: 'Al-Infitar', numberOfAyahs: 19, revelationType: 'مكية' },
  { number: 83, name: 'المطففين', englishName: 'Al-Mutaffifin', numberOfAyahs: 36, revelationType: 'مكية' },
  { number: 84, name: 'الانشقاق', englishName: 'Al-Inshiqaq', numberOfAyahs: 25, revelationType: 'مكية' },
  { number: 85, name: 'البروج', englishName: 'Al-Buruj', numberOfAyahs: 22, revelationType: 'مكية' },
  { number: 86, name: 'الطارق', englishName: 'At-Tariq', numberOfAyahs: 17, revelationType: 'مكية' },
  { number: 87, name: 'الأعلى', englishName: 'Al-A\'la', numberOfAyahs: 19, revelationType: 'مكية' },
  { number: 88, name: 'الغاشية', englishName: 'Al-Ghashiyah', numberOfAyahs: 26, revelationType: 'مكية' },
  { number: 89, name: 'الفجر', englishName: 'Al-Fajr', numberOfAyahs: 30, revelationType: 'مكية' },
  { number: 90, name: 'البلد', englishName: 'Al-Balad', numberOfAyahs: 20, revelationType: 'مكية' },
  { number: 91, name: 'الشمس', englishName: 'Ash-Shams', numberOfAyahs: 15, revelationType: 'مكية' },
  { number: 92, name: 'الليل', englishName: 'Al-Layl', numberOfAyahs: 21, revelationType: 'مكية' },
  { number: 93, name: 'الضحى', englishName: 'Ad-Duha', numberOfAyahs: 11, revelationType: 'مكية' },
  { number: 94, name: 'الشرح', englishName: 'Ash-Sharh', numberOfAyahs: 8, revelationType: 'مكية' },
  { number: 95, name: 'التين', englishName: 'At-Tin', numberOfAyahs: 8, revelationType: 'مكية' },
  { number: 96, name: 'العلق', englishName: 'Al-\'Alaq', numberOfAyahs: 19, revelationType: 'مكية' },
  { number: 97, name: 'القدر', englishName: 'Al-Qadr', numberOfAyahs: 5, revelationType: 'مكية' },
  { number: 98, name: 'البينة', englishName: 'Al-Bayyinah', numberOfAyahs: 8, revelationType: 'مدنية' },
  { number: 99, name: 'الزلزلة', englishName: 'Az-Zalzalah', numberOfAyahs: 8, revelationType: 'مدنية' },
  { number: 100, name: 'العاديات', englishName: 'Al-\'Adiyat', numberOfAyahs: 11, revelationType: 'مكية' },
  { number: 101, name: 'القارعة', englishName: 'Al-Qari\'ah', numberOfAyahs: 11, revelationType: 'مكية' },
  { number: 102, name: 'التكاثر', englishName: 'At-Takathur', numberOfAyahs: 8, revelationType: 'مكية' },
  { number: 103, name: 'العصر', englishName: 'Al-\'Asr', numberOfAyahs: 3, revelationType: 'مكية' },
  { number: 104, name: 'الهمزة', englishName: 'Al-Humazah', numberOfAyahs: 9, revelationType: 'مكية' },
  { number: 105, name: 'الفيل', englishName: 'Al-Fil', numberOfAyahs: 5, revelationType: 'مكية' },
  { number: 106, name: 'قريش', englishName: 'Quraysh', numberOfAyahs: 4, revelationType: 'مكية' },
  { number: 107, name: 'الماعون', englishName: 'Al-Ma\'un', numberOfAyahs: 7, revelationType: 'مكية' },
  { number: 108, name: 'الكوثر', englishName: 'Al-Kawthar', numberOfAyahs: 3, revelationType: 'مكية' },
  { number: 109, name: 'الكافرون', englishName: 'Al-Kafirun', numberOfAyahs: 6, revelationType: 'مكية' },
  { number: 110, name: 'النصر', englishName: 'An-Nasr', numberOfAyahs: 3, revelationType: 'مدنية' },
  { number: 111, name: 'المسد', englishName: 'Al-Masad', numberOfAyahs: 5, revelationType: 'مكية' },
  { number: 112, name: 'الإخلاص', englishName: 'Al-Ikhlas', numberOfAyahs: 4, revelationType: 'مكية' },
  { number: 113, name: 'الفلق', englishName: 'Al-Falaq', numberOfAyahs: 5, revelationType: 'مكية' },
  { number: 114, name: 'الناس', englishName: 'An-Nas', numberOfAyahs: 6, revelationType: 'مكية' }
];

// Offline fallbacks for instant loading of key surahs
export const PRELOADED_SURAHS: Record<number, Ayah[]> = {
  1: [
    { number: 1, numberInSurah: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
    { number: 2, numberInSurah: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' },
    { number: 3, numberInSurah: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ' },
    { number: 4, numberInSurah: 4, text: 'مَالِكِ يَوْمِ الدِّينِ' },
    { number: 5, numberInSurah: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ' },
    { number: 6, numberInSurah: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ' },
    { number: 7, numberInSurah: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ' }
  ],
  67: [
    { number: 1, numberInSurah: 1, text: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ' },
    { number: 2, numberInSurah: 2, text: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ' },
    { number: 3, numberInSurah: 3, text: 'الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ' },
    { number: 4, numberInSurah: 4, text: 'ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ' },
    { number: 5, numberInSurah: 5, text: 'وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِّلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ' }
  ],
  112: [
    { number: 1, numberInSurah: 1, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ' },
    { number: 2, numberInSurah: 2, text: 'اللَّهُ الصَّمَدُ' },
    { number: 3, numberInSurah: 3, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ' },
    { number: 4, numberInSurah: 4, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ' }
  ],
  113: [
    { number: 1, numberInSurah: 1, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ' },
    { number: 2, numberInSurah: 2, text: 'مِن شَرِّ مَا خَلَقَ' },
    { number: 3, numberInSurah: 3, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ' },
    { number: 4, numberInSurah: 4, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ' },
    { number: 5, numberInSurah: 5, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ' }
  ],
  114: [
    { number: 1, numberInSurah: 1, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' },
    { number: 2, numberInSurah: 2, text: 'مَلِكِ النَّاسِ' },
    { number: 3, numberInSurah: 3, text: 'إِلَٰهِ النَّاسِ' },
    { number: 4, numberInSurah: 4, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ' },
    { number: 5, numberInSurah: 5, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ' },
    { number: 6, numberInSurah: 6, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ' }
  ]
};

// Client-side fetch helper using AlQuran Cloud API with fallback
export async function fetchSurahAyahs(surahNumber: number): Promise<Ayah[]> {
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/ar.alafasy`, {
      cache: 'force-cache'
    });
    if (!res.ok) throw new Error('Failed to fetch surah data');
    const data = await res.json();
    if (data.status === 'OK' && data.data && data.data.ayahs) {
      return data.data.ayahs.map((a: any) => ({
        number: a.number,
        numberInSurah: a.numberInSurah,
        text: a.text,
        audio: a.audio,
        juz: a.juz
      }));
    }
  } catch (error) {
    console.warn('API Fetch failed, using fallback or offline state if available:', error);
  }

  if (PRELOADED_SURAHS[surahNumber]) {
    return PRELOADED_SURAHS[surahNumber];
  }

  // Fallback to simple placeholder if offline and not preloaded
  return [
    {
      number: 1,
      numberInSurah: 1,
      text: 'يتطلب عرض السورة الاتصال بالإنترنت...'
    }
  ];
}
