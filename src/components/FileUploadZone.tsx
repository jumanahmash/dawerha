import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Sparkles, AlertCircle, FileText } from 'lucide-react';
import { WasteAnalysisResult } from '../types';

interface FileUploadZoneProps {
  onAnalysisSuccess: (result: WasteAnalysisResult, imageBase64: string) => void;
  onOpenCamera: () => void;
}

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  onAnalysisSuccess,
  onOpenCamera
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('يرجى اختيار ملف صورة صالح (JPG, PNG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedImage(reader.result);
        setErrorMsg(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyzeSelectedImage = async () => {
    if (!selectedImage || isAnalyzing) return;

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/analyze-waste', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: selectedImage,
          mimeType: 'image/jpeg',
          notes: notes.trim() || undefined
        })
      });

      const data = await response.json();

      if (data.success && data.data) {
        onAnalysisSuccess(data.data, selectedImage);
      } else {
        throw new Error(data.error || 'لم يتمكن الذكاء الاصطناعي من تحليل الصورة بشكل صحيح.');
      }
    } catch (err: any) {
      console.error('File analysis error:', err);
      setErrorMsg(err.message || 'حدث خطأ أثناء إرسال الصورة للتحليل. حاول مرة أخرى.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-stone-200">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
        <div>
          <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
            <Upload className="w-5 h-5 text-green-700" />
            رفع صورة من ألبوم الصور للتحليل
          </h3>
          <p className="text-xs text-stone-500">اختر أي صورة نفاية منزلية للتعرف الآلي عبر الذكاء الاصطناعي</p>
        </div>
        <button
          onClick={onOpenCamera}
          className="text-xs bg-green-50 text-green-800 font-extrabold px-3.5 py-1.5 rounded-full border border-green-200 hover:bg-green-100 transition cursor-pointer"
        >
          أو افتح الكاميرا Live 📸
        </button>
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Drop / Selection Zone */}
      {!selectedImage ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-stone-300 hover:border-green-600 rounded-2xl p-8 text-center cursor-pointer bg-stone-50/50 hover:bg-green-50/30 transition group"
        >
          <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 mx-auto flex items-center justify-center mb-3 group-hover:scale-110 transition">
            <ImageIcon className="w-8 h-8" />
          </div>
          <h4 className="font-bold text-stone-800 text-base mb-1">اضغط هنا لاختيار صورة النفاية</h4>
          <p className="text-xs text-stone-500 max-w-xs mx-auto mb-3">
            يدعم صور البلاستيك، الكرتون، المعادن، النفايات العضوية، البطاريات، والأقمشة.
          </p>
          <span className="inline-block bg-white border border-stone-200 text-stone-700 px-4 py-1.5 rounded-xl text-xs font-bold shadow-2xs group-hover:bg-green-700 group-hover:text-white transition">
            استعراض الصور
          </span>
        </div>
      ) : (
        /* Selected Image Preview */
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden border border-stone-200 max-h-64 bg-stone-900 flex items-center justify-center">
            <img
              src={selectedImage}
              alt="المعاينة"
              className="max-h-64 w-full object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 left-3 bg-stone-900/80 hover:bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl backdrop-blur-xs transition cursor-pointer"
            >
              تغيير الصورة
            </button>
          </div>

          {/* Optional notes input */}
          <div>
            <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-stone-500" />
              ملاحظة إضافية لـ Gemini (اختياري):
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="مثال: علبة بها بقايا عصير، أو بطارية جوال قديمة..."
              className="w-full text-xs p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-green-600 bg-stone-50"
            />
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            onClick={handleAnalyzeSelectedImage}
            disabled={isAnalyzing}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm transition flex items-center justify-center gap-2 shadow-md cursor-pointer ${
              isAnalyzing
                ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white shadow-green-600/20 active:scale-98'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin text-amber-300" />
                <span>جاري تحليل الصورة عبر Gemini AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>تحليل الصورة فوراً</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
