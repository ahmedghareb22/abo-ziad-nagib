'use client';

import { useState, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { RotateCcw, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { TASBEEH_PRESETS, DhikrPreset } from '@/lib/data/tasbeehData';

function getSavedCountForPreset(presetId: string): number {
  if (typeof window !== 'undefined') {
    try {
      const savedCount = localStorage.getItem(`naguib_tasbeeh_${presetId}`);
      if (savedCount !== null) {
        return parseInt(savedCount, 10) || 0;
      }
    } catch (e) {
      console.error(e);
    }
  }
  return 0;
}

function TasbeehContent() {
  const searchParams = useSearchParams();
  const presetQuery = searchParams.get('preset');

  // Active Dhikr preset
  const [selectedPreset, setSelectedPreset] = useState<DhikrPreset>(() => {
    if (presetQuery) {
      const match = TASBEEH_PRESETS.find((p) => p.id === presetQuery);
      if (match) return match;
    }
    return TASBEEH_PRESETS[0];
  });

  const [count, setCount] = useState<number>(() => getSavedCountForPreset(selectedPreset.id));
  const [targetCount, setTargetCount] = useState<number>(33);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [customPresetModal, setCustomPresetModal] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // Web Audio Context for gentle subtle click tone
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
        }
      }

      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      if (audioCtxRef.current) {
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, audioCtxRef.current.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, audioCtxRef.current.currentTime + 0.05);

        gain.gain.setValueAtTime(0.08, audioCtxRef.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start();
        osc.stop(audioCtxRef.current.currentTime + 0.05);
      }
    } catch (e) {
      // Audio playback quiet fail
    }
  };

  const handleIncrement = () => {
    const next = count + 1;
    setCount(next);
    playClickSound();

    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 150);

    try {
      localStorage.setItem(`naguib_tasbeeh_${selectedPreset.id}`, next.toString());
    } catch (e) {
      console.error(e);
    }

    // Trigger haptic if supported
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(25);
    }
  };

  const handleReset = () => {
    setCount(0);
    try {
      localStorage.setItem(`naguib_tasbeeh_${selectedPreset.id}`, '0');
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelectPreset = (preset: DhikrPreset) => {
    setSelectedPreset(preset);
    setCount(getSavedCountForPreset(preset.id));
    setTargetCount(preset.recommendedCount || 33);
    setCustomPresetModal(false);
  };

  const progressPercentage = targetCount > 0 ? Math.min(100, Math.round((count / targetCount) * 100)) : 0;

  return (
    <div className="max-w-2xl mx-auto py-4 sm:py-6 space-y-8">

      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10211D] border border-[#263C35] text-xs font-semibold text-[#C8A96B]">
          <span>📿</span>
          <span>السبحة الإلكترونية</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F4F1E8]">
          السبحة الرقمية
        </h1>
        <p className="text-xs sm:text-sm text-[#8FAF9F]">
          اذكر الله تعالى وادعُ لنجيب محمد الغزالي بالرحمة والمغفرة.
        </p>
      </div>

      {/* Main Misbaha Container */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#10211D] via-[#142923] to-[#10211D] border border-[#263C35] p-6 sm:p-10 shadow-2xl text-center space-y-8 gold-glow">
        
        {/* Top Controls Bar */}
        <div className="flex items-center justify-between border-b border-[#263C35] pb-4">
          
          {/* Target Selector */}
          <div className="flex items-center gap-1.5 bg-[#0B1714] p-1 rounded-full border border-[#263C35]">
            {[33, 100, 0].map((num) => (
              <button
                key={num}
                onClick={() => setTargetCount(num)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  targetCount === num
                    ? 'bg-[#C8A96B] text-[#0B1714]'
                    : 'text-[#8FAF9F] hover:text-[#F4F1E8]'
                }`}
              >
                {num === 0 ? 'مفتوح' : num}
              </button>
            ))}
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-full border transition-all ${
              soundEnabled
                ? 'bg-[#142923] text-[#C8A96B] border-[#C8A96B]/40'
                : 'bg-[#0B1714] text-[#8FAF9F] border-[#263C35]'
            }`}
            title={soundEnabled ? 'إيقاف الصوت' : 'تشغيل الصوت'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

        </div>

        {/* Current Dhikr Name & Arabic Text */}
        <div className="space-y-3">
          <button
            onClick={() => setCustomPresetModal(!customPresetModal)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1714] border border-[#C8A96B]/40 text-[#C8A96B] hover:border-[#C8A96B] text-sm font-bold transition-all"
          >
            <span>{selectedPreset.name}</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          <h2 className="font-quran text-2xl sm:text-3xl md:text-4xl font-bold text-[#F4F1E8] leading-relaxed min-h-[4rem] flex items-center justify-center">
            «{selectedPreset.arabic}»
          </h2>

          {selectedPreset.virtue && (
            <p className="text-xs text-[#8FAF9F] max-w-md mx-auto">
              {selectedPreset.virtue}
            </p>
          )}
        </div>

        {/* Counter Display & Progress */}
        <div className="space-y-3">
          <div className="inline-block bg-[#0B1714] px-8 py-4 rounded-2xl border border-[#263C35] gold-border-glow min-w-[180px]">
            <span className={`font-mono text-5xl sm:text-6xl font-bold text-[#C8A96B] tracking-wider transition-transform duration-100 block ${
              isAnimating ? 'scale-110' : 'scale-100'
            }`}>
              {String(count).padStart(3, '0')}
            </span>
          </div>

          {targetCount > 0 && (
            <div className="max-w-xs mx-auto space-y-1">
              <div className="w-full bg-[#0B1714] rounded-full h-2 overflow-hidden border border-[#263C35]">
                <div
                  className="bg-[#C8A96B] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-[#8FAF9F]">
                <span>الهدف: {targetCount}</span>
                <span>{progressPercentage}%</span>
              </div>
            </div>
          )}
        </div>

        {/* Main Big Counter Button */}
        <div className="py-2 flex justify-center">
          <button
            onClick={handleIncrement}
            className="group relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-b from-[#142923] to-[#0B1714] border-4 border-[#C8A96B]/60 hover:border-[#C8A96B] active:scale-95 transition-all shadow-xl shadow-[#C8A96B]/10 flex flex-col items-center justify-center gap-1 select-none cursor-pointer"
          >
            <span className="text-3xl sm:text-4xl">📿</span>
            <span className="text-sm sm:text-base font-bold text-[#F4F1E8] group-hover:text-[#C8A96B] transition-colors">
              اضغط للذكر
            </span>
          </button>
        </div>

        {/* Secondary Action Buttons */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={handleReset}
            className="px-5 py-2.5 rounded-full bg-[#0B1714] border border-[#263C35] text-[#8FAF9F] hover:text-[#C8A96B] hover:border-[#C8A96B]/40 text-xs font-medium transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة العداد</span>
          </button>

          <button
            onClick={() => setCustomPresetModal(true)}
            className="px-5 py-2.5 rounded-full bg-[#142923] border border-[#C8A96B]/40 text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#0B1714] text-xs font-bold transition-all"
          >
            اختيار ذكر آخر
          </button>
        </div>

        {/* Respectful Spiritual Note */}
        <div className="pt-4 border-t border-[#263C35] text-xs text-[#8FAF9F] leading-relaxed">
          <p className="text-[#C8A96B] font-medium">
            نسأل الله أن يتقبل هذا الذكر ويجعل أجره في ميزان حسنات نجيب محمد الغزالي. 🤍
          </p>
        </div>

      </div>

      {/* Preset Picker Modal / Drawer */}
      {customPresetModal && (
        <div className="fixed inset-0 z-50 bg-[#0B1714]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#10211D] border border-[#263C35] rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl animate-fade-in max-h-[85vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-[#263C35] pb-3">
              <h3 className="text-lg font-bold text-[#F4F1E8]">
                اختر الذكر
              </h3>
              <button
                onClick={() => setCustomPresetModal(false)}
                className="text-[#8FAF9F] hover:text-[#F4F1E8] text-sm px-2 py-1"
              >
                إغلاق
              </button>
            </div>

            <div className="space-y-2">
              {TASBEEH_PRESETS.map((preset) => {
                const isSelected = selectedPreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`w-full text-right p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#142923] border-[#C8A96B] text-[#C8A96B]'
                        : 'bg-[#0B1714] border-[#263C35] text-[#F4F1E8] hover:border-[#C8A96B]/40'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-sm">{preset.name}</div>
                      <div className="font-quran text-base text-[#F4F1E8]">
                        «{preset.arabic}»
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default function TasbeehPage() {
  return (
    <Suspense fallback={
      <div className="text-center py-20 text-[#8FAF9F]">
        جاري تحميل السبحة الرقمية...
      </div>
    }>
      <TasbeehContent />
    </Suspense>
  );
}
