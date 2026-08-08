import React, { useState } from 'react';
import { DIRECTORY_ITEMS } from '../data/riyadhWasteData';
import { WasteAnalysisResult } from '../types';
import { Search, Filter, CheckCircle2, MapPin, Sparkles } from 'lucide-react';

interface WasteDirectoryProps {
  onSelectItem: (item: WasteAnalysisResult) => void;
}

export const WasteDirectory: React.FC<WasteDirectoryProps> = ({ onSelectItem }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'الكل 🌐' },
    { id: 'plastic_recyclable', name: 'إعادة تدوير ♻️' },
    { id: 'organic', name: 'عضوي وطعام 🍎' },
    { id: 'hazardous', name: 'خطرة وبطاريات 🔋' },
    { id: 'reuse_textile', name: 'ملابس وتبرع 👕' },
    { id: 'e_waste', name: 'إلكترونيات 💻' }
  ];

  const filteredItems = DIRECTORY_ITEMS.filter((item) => {
    const matchesSearch =
      item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.instruction.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-stone-100">
        <div>
          <h3 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
            <span>📚</span> دليل البحث المباشر في تصنيفات أمانة الرياض
          </h3>
          <p className="text-xs text-stone-500">
            ابحث عن أي قطعة منزلية لمعرفة الفئة والتصنيف وحاويتها المخصصة
          </p>
        </div>
        <span className="text-xs bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full">
          {filteredItems.length} عنصر مسجل
        </span>
      </div>

      {/* Search Input & Category Filter */}
      <div className="space-y-3">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ابحث باسم العنصر (مثال: علبة ألومنيوم، كرتون، بطارية، مياه)..."
            className="w-full text-sm py-3.5 pr-11 pl-4 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600 bg-stone-50 font-medium"
          />
          <Search className="w-5 h-5 text-stone-400 absolute right-4 top-3.5" />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-green-700 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item, index) => (
          <div
            key={index}
            onClick={() => onSelectItem(item)}
            className="p-4 rounded-2xl border border-stone-200 hover:border-green-500 bg-stone-50/50 hover:bg-emerald-50/30 transition text-right cursor-pointer flex items-start gap-3 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-white border border-stone-200 flex items-center justify-center text-2xl shadow-2xs group-hover:scale-105 transition shrink-0">
              {item.icon}
            </div>

            <div className="flex-grow space-y-1">
              <div className="flex justify-between items-center">
                <h4 className="font-extrabold text-stone-900 text-sm group-hover:text-green-800">
                  {item.itemName}
                </h4>
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: item.containerHex || '#16a34a' }}
                >
                  {item.categoryName}
                </span>
              </div>

              <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                {item.instruction}
              </p>

              <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1 border-t border-stone-200/60 mt-2">
                <span className="flex items-center gap-1 font-medium">
                  <MapPin className="w-3 h-3 text-green-700" />
                  {item.containerColor}
                </span>
                <span className="font-bold text-emerald-700">+{item.ecoPoints} نقطة</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="p-8 text-center bg-stone-50 rounded-2xl border border-stone-200">
          <p className="text-stone-500 font-bold mb-2">لم نجد نتائج مطابقة لـ "{searchTerm}"</p>
          <p className="text-xs text-stone-400">
            يمكنك استخدام الكاميرا لالتقاط صورة للعنصر وسيتعرف عليه Gemini تلقائياً!
          </p>
        </div>
      )}
    </div>
  );
};
