import React from 'react';
import { Camera, Leaf, Sparkles, Trophy, MapPin, Info } from 'lucide-react';

interface NavbarProps {
  totalPoints: number;
  scanCount: number;
  onOpenCamera: () => void;
  activeTab: 'scan' | 'bins' | 'directory' | 'history';
  setActiveTab: (tab: 'scan' | 'bins' | 'directory' | 'history') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalPoints,
  scanCount,
  onOpenCamera,
  activeTab,
  setActiveTab
}) => {
  return (
    <header className="bg-white border-b border-green-100 sticky top-0 z-30 shadow-xs">
      {/* Top endorsement bar */}
      <div className="bg-[#1A2E26] text-emerald-100 py-2 px-4 text-xs font-medium">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 sm:gap-4 text-center sm:text-right">
          <div className="flex items-center gap-2">
            <span className="text-base">🌴</span>
            <span className="font-bold text-white">مبادرة الفرز الذكي - أمانة منطقة الرياض</span>
            <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2.5 py-0.5 rounded-full font-bold border border-emerald-500/30">
              معايير رسمية 2026
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-emerald-200/90 text-[11px] font-mono">
            <span className="px-2 py-0.5 bg-emerald-900/60 rounded text-[10px] font-bold text-emerald-300 border border-emerald-700/50">
              GEMINI 1.5 FLASH
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1 font-sans">
              <MapPin className="w-3 h-3 text-emerald-400" /> مدينة الرياض
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg shadow-green-900/20 shrink-0">
            🌴
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-black tracking-tighter text-green-950 leading-none">
                دَوِّرْهَـا <span className="text-green-600 text-xl font-black">DAWERHA</span>
              </h1>
              <span className="bg-green-50 text-green-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border border-green-200 hidden sm:inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" /> ذكاء اصطناعي
              </span>
            </div>
            <p className="text-[11px] font-extrabold text-stone-400 tracking-wider mt-1 uppercase">
              رؤية أمانة منطقة الرياض الذكية
            </p>
          </div>
        </div>

        {/* User Impact Summary Badge & Camera Quick Launch */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl px-3.5 py-1.5 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-black text-sm shadow-xs">
              <Trophy className="w-4 h-4 text-amber-300" />
            </div>
            <div className="text-right">
              <div className="text-[10px] text-emerald-900 font-extrabold leading-tight">نقاط الاستدامة</div>
              <div className="text-sm font-black text-emerald-800 flex items-center gap-1">
                +{totalPoints} <span className="text-[10px] font-bold text-emerald-600">نقطة</span>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenCamera}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-2xl font-bold text-sm shadow-lg shadow-green-900/20 transition flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span className="hidden sm:inline">افتح الكاميرا</span>
            <span className="sm:hidden">الكاميرا</span>
          </button>
        </div>
      </div>

      {/* Tabs bar */}
      <div className="border-t border-green-100/80 bg-[#F9FAF9]">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-1.5 overflow-x-auto py-2 scrollbar-none">
          <button
            onClick={() => setActiveTab('scan')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'scan'
                ? 'bg-white text-green-900 shadow-xs border border-green-200/80'
                : 'text-stone-600 hover:bg-stone-200/50'
            }`}
          >
            <Camera className="w-4 h-4 text-green-600" />
            التقاط الصورة والتحليل الذكي
          </button>

          <button
            onClick={() => setActiveTab('bins')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'bins'
                ? 'bg-white text-green-900 shadow-xs border border-green-200/80'
                : 'text-stone-600 hover:bg-stone-200/50'
            }`}
          >
            <Leaf className="w-4 h-4 text-emerald-600" />
            دليل حاويات أمانة الرياض
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'directory'
                ? 'bg-white text-green-900 shadow-xs border border-green-200/80'
                : 'text-stone-600 hover:bg-stone-200/50'
            }`}
          >
            <Info className="w-4 h-4 text-blue-600" />
            دليل التدوير والفرز المباشر
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeTab === 'history'
                ? 'bg-white text-green-900 shadow-xs border border-green-200/80'
                : 'text-stone-600 hover:bg-stone-200/50'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            سجل الفحص والأوسمة ({scanCount})
          </button>
        </div>
      </div>
    </header>
  );
};
