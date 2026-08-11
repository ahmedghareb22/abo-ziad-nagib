import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-[#0D1B18] border-t border-[#263C35] mt-16 pt-12 pb-16 px-4 sm:px-6 text-center">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Crescent / Geometric Ornament */}
        <div className="flex items-center justify-center gap-3">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C8A96B]/50" />
          <div className="w-8 h-8 rounded-full bg-[#142923] border border-[#C8A96B]/40 flex items-center justify-center text-[#C8A96B]">
            🕊️
          </div>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C8A96B]/50" />
        </div>

        {/* Primary Tribute */}
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-[#F4F1E8]">
            صدقة جارية عن روح نجيب محمد الغزالي
          </h3>
          <p className="text-sm text-[#C8A96B]">
            اللهم اجعلها صدقةً جاريةً ونورًا ورحمةً له في قبره
          </p>
        </div>

        {/* Final Prayer Message */}
        <div className="p-4 rounded-2xl bg-[#142923]/60 border border-[#263C35] text-sm text-[#B7C1BA] leading-relaxed max-w-2xl mx-auto">
          «اللهم ارحم نجيب محمد الغزالي، واغفر له، ونوّر قبره، وآنس وحشته، واجعل الجنة داره ومستقره، واجمعنا به في جناتك جنات النعيم. نسألكم الدعاء له بالرحمة والمغفرة. 🤍»
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#8FAF9F]">
          <Link href="/" className="hover:text-[#C8A96B] transition-colors">الرئيسية</Link>
          <Link href="/quran" className="hover:text-[#C8A96B] transition-colors">القرآن الكريم</Link>
          <Link href="/adhkar" className="hover:text-[#C8A96B] transition-colors">الأذكار</Link>
          <Link href="/tasbeeh" className="hover:text-[#C8A96B] transition-colors">السبحة الإلكترونية</Link>
          <Link href="/duas" className="hover:text-[#C8A96B] transition-colors">الأدعية</Link>
          <Link href="/about" className="hover:text-[#C8A96B] transition-colors">عن نجيب</Link>
        </div>

        {/* Sub-text */}
        <p className="text-xs text-[#8FAF9F]/80">
          رحمه الله رحمةً واسعة وأسكنه فسيح جناته 🤍
        </p>

      </div>
    </footer>
  );
}
