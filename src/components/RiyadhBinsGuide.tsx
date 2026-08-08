import React from 'react';
import { RIYADH_BINS } from '../data/riyadhWasteData';
import { MapPin, Check, X, ShieldAlert, Sparkles, Navigation } from 'lucide-react';

export const RiyadhBinsGuide: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Section Banner */}
      <div className="bg-gradient-to-r from-green-800 via-emerald-800 to-green-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30 inline-block mb-2">
            مبادرة الفرز من المصدر - أمانة منطقة الرياض
          </span>
          <h2 className="text-2xl sm:text-4xl font-black mb-3">دليل ألوان ونظافة حاويات مدينة الرياض 🌴</h2>
          <p className="text-sm sm:text-base text-emerald-100 leading-relaxed font-medium">
            تطبق أمانة منطقة الرياض نظام الفرز الذكي لحفظ صحة البيئة والمظهر الحضاري للمدينة. تعرف على دلالة ألوان الحاويات وما يوضع بها.
          </p>
        </div>
        <div className="absolute left-4 bottom-0 opacity-10 text-9xl pointer-events-none hidden sm:block">
          ♻️
        </div>
      </div>

      {/* Grid of Bin Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {RIYADH_BINS.map((bin) => (
          <div
            key={bin.id}
            className="bg-white rounded-3xl border-2 border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition text-right flex flex-col justify-between"
          >
            {/* Bin Color Header */}
            <div
              className="p-5 text-white flex justify-between items-center"
              style={{ backgroundColor: bin.colorHex }}
            >
              <div className="flex items-center gap-3">
                <span className="text-4xl bg-white/20 p-2 rounded-2xl backdrop-blur-xs">{bin.icon}</span>
                <div>
                  <span className="text-xs bg-black/20 px-2.5 py-0.5 rounded-full font-bold">
                    أمانة الرياض
                  </span>
                  <h3 className="text-xl font-extrabold">{bin.colorName}</h3>
                </div>
              </div>
              <span className="text-2xl font-black">{bin.icon}</span>
            </div>

            {/* Bin Body Details */}
            <div className="p-6 space-y-4 flex-grow">
              <div>
                <h4 className="font-extrabold text-stone-900 text-base mb-1">{bin.title}</h4>
                <p className="text-xs text-stone-600 font-medium leading-relaxed bg-stone-50 p-3 rounded-xl border border-stone-200">
                  {bin.instructions}
                </p>
              </div>

              {/* Allowed Items */}
              <div>
                <h5 className="text-xs font-bold text-emerald-800 mb-2 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" /> مسموح إلقاؤه هنا:
                </h5>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-700">
                  {bin.allowedItems.map((item, idx) => (
                    <li key={idx} className="bg-emerald-50/60 p-2 rounded-lg border border-emerald-100 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Forbidden Items */}
              <div>
                <h5 className="text-xs font-bold text-red-800 mb-2 flex items-center gap-1.5">
                  <X className="w-4 h-4 text-red-600" /> ممنوع هنا:
                </h5>
                <ul className="grid grid-cols-1 gap-1 text-xs text-stone-600">
                  {bin.forbiddenItems.map((item, idx) => (
                    <li key={idx} className="bg-red-50/60 p-2 rounded-lg border border-red-100 flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Location Note */}
            <div className="bg-stone-50 p-4 border-t border-stone-200 text-xs text-stone-600 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-green-700 shrink-0" />
              <span>{bin.riyadhLocations}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
