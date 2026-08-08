import React from 'react';
import { SAMPLE_WASTE_ITEMS } from '../data/riyadhWasteData';
import { WasteAnalysisResult, SampleWasteItem } from '../types';
import { Sparkles } from 'lucide-react';

interface SampleImagesSectionProps {
  onSelectSample: (result: WasteAnalysisResult, imageUrl: string) => void;
}

export const SampleImagesSection: React.FC<SampleImagesSectionProps> = ({
  onSelectSample
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <span>🧪</span> تجربة سريعة بعينات حقيقية
          </h3>
          <p className="text-xs text-stone-500">
            اضغط على أي عنصر أدناه لتجربة الفرز الفوري بنظام الذكاء الاصطناعي ومعرفة حاويته المعتمدة بالرياض
          </p>
        </div>
        <span className="text-[11px] bg-amber-100 text-amber-900 font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-600" />
          اختبار فوري
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {SAMPLE_WASTE_ITEMS.map((item: SampleWasteItem) => (
          <button
            key={item.id}
            onClick={() => onSelectSample(item.presetResult, item.imageUrl)}
            className="group relative bg-stone-50 hover:bg-emerald-50/60 border border-stone-200 hover:border-emerald-300 rounded-2xl overflow-hidden text-right transition duration-200 shadow-2xs hover:shadow-md cursor-pointer flex flex-col"
          >
            <div className="relative h-28 w-full overflow-hidden bg-stone-200">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute top-2 right-2 bg-stone-900/70 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                <span>{item.icon}</span>
                <span>{item.category}</span>
              </div>
            </div>

            <div className="p-3 flex-grow flex flex-col justify-between">
              <h4 className="font-bold text-xs text-stone-800 group-hover:text-emerald-900 line-clamp-1">
                {item.title}
              </h4>
              <p className="text-[10px] text-stone-500 mt-1 flex items-center justify-between">
                <span>{item.presetResult.containerColor.split(' ')[0]} {item.presetResult.containerColor.split(' ')[1]}</span>
                <span className="font-bold text-emerald-700">+{item.presetResult.ecoPoints} pt</span>
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
