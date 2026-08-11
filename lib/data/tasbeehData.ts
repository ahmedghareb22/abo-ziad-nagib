export interface DhikrPreset {
  id: string;
  name: string;
  arabic: string;
  translation?: string;
  recommendedCount: number;
  virtue?: string;
}

export const TASBEEH_PRESETS: DhikrPreset[] = [
  {
    id: 'subhanallah',
    name: 'التسبيح',
    arabic: 'سُبْحَانَ اللَّهِ',
    recommendedCount: 33,
    virtue: 'تنزيه لله سبحانه عن كل نقص، وغرس للنخل في الجنة'
  },
  {
    id: 'alhamdulillah',
    name: 'التحميد',
    arabic: 'الْحَمْدُ لِلَّهِ',
    recommendedCount: 33,
    virtue: 'الناطق بها يملأ الميزان بالخيرات والشكر لله'
  },
  {
    id: 'allahuakbar',
    name: 'التكبير',
    arabic: 'اللَّهُ أَكْبَرُ',
    recommendedCount: 33,
    virtue: 'إقرار بأعظمية الله في القلب وفي الكون'
  },
  {
    id: 'lailahaillallah',
    name: 'التهليل',
    arabic: 'لاَ إِلَهَ إِلاَّ اللَّهُ',
    recommendedCount: 100,
    virtue: 'أفضل ما قال النبيون، كلمة التوحيد الخالصة'
  },
  {
    id: 'astaghfirullah',
    name: 'الاستغفار',
    arabic: 'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
    recommendedCount: 100,
    virtue: 'سبب لفتح أبواب الرزق والرحمة والمغفرة'
  },
  {
    id: 'salawat',
    name: 'الصلاة على النبي ﷺ',
    arabic: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
    recommendedCount: 10,
    virtue: 'سبب لكفاية الهموم وغفران الذنوب ونيل الشفاعة'
  },
  {
    id: 'la_hawla',
    name: 'الحوقلة',
    arabic: 'لاَ حَوْلَ وَلاَ قُوَّةَ إِلاَّ بِاللَّهِ',
    recommendedCount: 33,
    virtue: 'كنز من كنوز الجنة وتسليم بالقدرة الإلهية'
  },
  {
    id: 'subhanallah_bihamdihi',
    name: 'التسبيح والمحمدة',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    recommendedCount: 100,
    virtue: 'كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن'
  }
];
