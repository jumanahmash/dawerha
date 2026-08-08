import React from 'react';
import { ScanHistoryItem } from '../types';
import { Trophy, Leaf, Trash2, Calendar, Award, CheckCircle2, Sparkles } from 'lucide-react';

interface EcoImpactTrackerProps {
  history: ScanHistoryItem[];
  totalPoints: number;
  onClearHistory: () => void;
  onSelectHistoryItem: (item: ScanHistoryItem) => void;
}

export const EcoImpactTracker: React.FC<EcoImpactTrackerProps> = ({
  history,
  totalPoints,
  onClearHistory,
  onSelectHistoryItem
}) => {
  // Calculate total CO2 saved
  const co2SavedSum = history.reduce((acc, curr) => {
    const val = parseFloat(curr.result.co2SavedKg || '0.25');
    return acc + (isNaN(val) ? 0.25 : val);
  }, 0);

  const achievements = [
    {
      title: 'صديق الرياض الخضراء 🌴',
      desc: 'إنجاز أول فرز ناجح',
      achieved: history.length >= 1
    },
    {
      title: 'خبير الحاوية الزرقاء ♻️',
      desc: 'فرز 3 عناصر قابلة للتدوير',
      achieved: history.filter(h => h.result.category === 'plastic_recyclable').length >= 3
    },
    {
      title: 'بطل الاستدامة البيئية 🏆',
      desc: 'جمع أكثر من 100 نقطة بيئية',
      achieved: totalPoints >= 100
    }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Summary Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-emerald-600 to-green-800 text-white rounded-3xl p-6 shadow-md flex items-center justify-between">
          <div>
            <div className="text-xs text-emerald-200 font-bold mb-1">مجموع النقاط البيئية</div>
            <div className="text-3xl sm:text-4xl font-black">{totalPoints}</div>
            <div className="text-[11px] text-emerald-100 mt-1">مكافآت التدوير بالرياض</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl">
            🏆
          </div>
        </div>

        <div className="bg-white border-2 border-stone-200 rounded-3xl p-6 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-stone-500 font-bold mb-1">العناصر المفحوصة</div>
            <div className="text-3xl font-black text-stone-900">{history.length}</div>
            <div className="text-[11px] text-stone-500 mt-1">عملية فرز موثوقة</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center text-2xl">
            ♻️
          </div>
        </div>

        <div className="bg-white border-2 border-stone-200 rounded-3xl p-6 shadow-xs flex items-center justify-between">
          <div>
            <div className="text-xs text-stone-500 font-bold mb-1">انبعاثات CO2 الموفرة</div>
            <div className="text-3xl font-black text-emerald-700">{co2SavedSum.toFixed(2)} <span className="text-sm font-bold">كجم</span></div>
            <div className="text-[11px] text-stone-500 mt-1">مساهمة في بيئة الرياض</div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl">
            🌱
          </div>
        </div>
      </div>

      {/* Badges / Achievements */}
      <div className="bg-white rounded-[32px] p-6 shadow-sm border border-stone-200">
        <h3 className="text-base font-extrabold text-stone-900 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          شارات وأوسمة الفرز البيئي في الرياض
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border text-right transition flex items-center gap-3 ${
                ach.achieved
                  ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                  : 'bg-stone-50 border-stone-200 text-stone-400 opacity-60'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 ${
                ach.achieved ? 'bg-amber-500 text-white shadow-xs' : 'bg-stone-200 text-stone-500'
              }`}>
                {ach.achieved ? '⭐' : '🔒'}
              </div>
              <div>
                <h4 className="font-extrabold text-xs">{ach.title}</h4>
                <p className="text-[11px] opacity-80">{ach.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* History Log */}
      <div className="bg-white rounded-[32px] p-6 shadow-sm border border-stone-200 space-y-4">
        <div className="flex justify-between items-center pb-3 border-b border-stone-100">
          <div>
            <h3 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-green-700" />
              سجل الفحص والتقاط الكاميرا
            </h3>
            <p className="text-xs text-stone-500">العناصر التي قمت بتحليلها وتأكيد طريقة التخلص منها</p>
          </div>

          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-xs text-red-600 hover:text-red-800 font-bold px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 transition flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> مسح السجل
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="p-8 text-center bg-stone-50 rounded-2xl border border-stone-200">
            <div className="text-4xl mb-2">📸</div>
            <p className="font-bold text-stone-700 text-sm mb-1">لا يوجد سجل فحص حتى الآن</p>
            <p className="text-xs text-stone-500">
              شغّل الكاميرا الآن والتقط صورة لأي نفايات منزلية لتبدأ في كسب النقاط البيئية!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectHistoryItem(item)}
                className="p-4 rounded-2xl border border-stone-200 hover:border-green-500 bg-stone-50/50 hover:bg-emerald-50/40 transition flex items-center justify-between gap-3 text-right cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {item.userImage ? (
                    <img
                      src={item.userImage}
                      alt={item.result.itemName}
                      className="w-12 h-12 rounded-xl object-cover border border-stone-200 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-2xl shrink-0">
                      {item.result.icon}
                    </div>
                  )}

                  <div>
                    <h4 className="font-extrabold text-stone-900 text-sm">
                      {item.result.itemName}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                      <span>{item.result.containerColor}</span>
                      <span>•</span>
                      <span>{item.timestamp}</span>
                    </div>
                  </div>
                </div>

                <div className="text-left shrink-0">
                  <span className="text-xs font-black text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                    +{item.result.ecoPoints} نقطة
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
