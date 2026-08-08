import React from 'react';
import { WasteAnalysisResult } from '../types';
import {
  CheckCircle2,
  Sparkles,
  MapPin,
  Leaf,
  Share2,
  ThumbsUp,
  Award,
  Info,
  ArrowRight
} from 'lucide-react';

interface AnalysisResultCardProps {
  result: WasteAnalysisResult;
  analyzedImage?: string;
  onClose?: () => void;
  onScanAnother: () => void;
}

export const AnalysisResultCard: React.FC<AnalysisResultCardProps> = ({
  result,
  analyzedImage,
  onClose,
  onScanAnother
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleShare = () => {
    const text = `تأكدت من طريقة التخلص الصحيحة لـ (${result.itemName}) عبر تطبيق دَوِّرْهَـا لأمانة منطقة الرياض! 🌴\nالحاوية المعتمدة: ${result.containerColor}\nالتعليمات: ${result.instruction}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-[32px] border-2 border-green-200/80 shadow-xl overflow-hidden text-right my-6">
      {/* Result Header Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-white p-5 sm:p-6 relative">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner border border-white/20">
              {result.icon || '♻️'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-emerald-500/20 text-emerald-300 font-bold px-2.5 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 animate-spin" /> نتيجة Gemini Vision
                </span>
                {result.confidence && (
                  <span className="text-[11px] text-stone-300 bg-stone-800 px-2 py-0.5 rounded-full">
                    دقة AI: %{result.confidence}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black mt-1 text-white leading-tight">
                {result.itemName}
              </h2>
            </div>
          </div>

          <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-2xl p-3 flex items-center gap-3 text-emerald-200 self-stretch sm:self-auto justify-between sm:justify-start">
            <div className="text-right">
              <div className="text-[10px] text-emerald-300 font-bold">نقاط مضافة</div>
              <div className="text-xl font-black text-amber-300 flex items-center gap-1">
                +{result.ecoPoints} <span className="text-xs text-white">نقطة</span>
              </div>
            </div>
            <Award className="w-7 h-7 text-amber-300 animate-bounce" />
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Image & Main Category Card */}
          <div className="md:col-span-5 space-y-4">
            {analyzedImage ? (
              <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 max-h-64 flex items-center justify-center group shadow-xs">
                <img
                  src={analyzedImage}
                  alt={result.itemName}
                  className="w-full h-full object-cover max-h-64"
                />
                <div className="absolute bottom-2 right-2 bg-stone-900/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-xl font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  تم الفحص بالصورة
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-gradient-to-br from-stone-50 to-emerald-50/50 border border-stone-200 text-center flex flex-col items-center justify-center">
                <span className="text-6xl mb-2">{result.icon}</span>
                <span className="font-bold text-stone-700 text-sm">{result.categoryName}</span>
              </div>
            )}

            {/* Riyadh Municipality Container Badge */}
            <div
              className="p-4 rounded-2xl text-white font-bold shadow-md flex items-center justify-between"
              style={{ backgroundColor: result.containerHex || '#2563eb' }}
            >
              <div>
                <div className="text-xs opacity-90 font-medium">الحاوية المعتمدة بالرياض:</div>
                <div className="text-lg font-black">{result.containerColor}</div>
              </div>
              <MapPin className="w-8 h-8 opacity-80" />
            </div>

            {/* Environmental Savings Stats */}
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="bg-stone-50 border border-stone-200 p-3 rounded-2xl">
                <div className="text-stone-500 mb-0.5">قابيلية التدوير</div>
                <div className="text-base font-black text-blue-700">
                  %{result.recyclabilityScore || 95}
                </div>
              </div>
              <div className="bg-stone-50 border border-stone-200 p-3 rounded-2xl">
                <div className="text-stone-500 mb-0.5">الوفر في الكربون</div>
                <div className="text-base font-black text-emerald-700">
                  {result.co2SavedKg || '0.25 كجم'}
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Instructions & Policy Guidelines */}
          <div className="md:col-span-7 space-y-4 flex flex-col justify-between">
            {/* Instruction Box */}
            <div className="bg-emerald-50/70 border-2 border-emerald-200/80 p-5 rounded-2xl space-y-2">
              <h3 className="font-extrabold text-emerald-950 text-base sm:text-lg flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                طريقة التخلص الصحيحة (معايير أمانة الرياض):
              </h3>
              <p className="text-sm text-emerald-900 leading-relaxed font-medium bg-white/80 p-3.5 rounded-xl border border-emerald-100/80 shadow-2xs">
                {result.instruction}
              </p>
            </div>

            {/* Eco Tip */}
            {result.tips && (
              <div className="bg-amber-50/70 border border-amber-200/80 p-4 rounded-2xl flex items-start gap-3 text-amber-900 text-xs sm:text-sm">
                <Leaf className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-amber-950 mb-0.5">نصيحة بيئية ذكية:</span>
                  <span>{result.tips}</span>
                </div>
              </div>
            )}

            {/* Riyadh Policy Note */}
            <div className="bg-stone-100/80 p-3.5 rounded-xl border border-stone-200 text-stone-600 text-xs flex items-center gap-2">
              <Info className="w-4 h-4 text-stone-500 shrink-0" />
              <span>
                {result.riyadhPolicyNote ||
                  'ضمن إرشادات الفرز من المصدر المعتمدة لدى أمانة منطقة الرياض لصحة المستهلك والمظهر الحضاري.'}
              </span>
            </div>

            {/* Buttons / Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onScanAnother}
                className="flex-1 bg-green-700 hover:bg-green-800 text-white py-3.5 px-5 rounded-2xl font-bold text-sm transition shadow-md shadow-green-700/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>فحص عنصر آخر</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>

              <button
                onClick={handleShare}
                className="bg-stone-100 hover:bg-stone-200 text-stone-800 py-3.5 px-4 rounded-2xl font-bold text-sm transition border border-stone-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>{copied ? 'تم النسخ!' : 'مشاركة الإرشادات'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
