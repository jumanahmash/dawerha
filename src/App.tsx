import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CameraModal } from './components/CameraModal';
import { FileUploadZone } from './components/FileUploadZone';
import { SampleImagesSection } from './components/SampleImagesSection';
import { AnalysisResultCard } from './components/AnalysisResultCard';
import { RiyadhBinsGuide } from './components/RiyadhBinsGuide';
import { WasteDirectory } from './components/WasteDirectory';
import { EcoImpactTracker } from './components/EcoImpactTracker';
import { WasteAnalysisResult, ScanHistoryItem } from './types';
import { Camera, Sparkles, Shield, ArrowUpRight, Leaf, MapPin, ExternalLink } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'scan' | 'bins' | 'directory' | 'history'>('scan');
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [currentResult, setCurrentResult] = useState<WasteAnalysisResult | null>(null);
  const [currentImage, setCurrentImage] = useState<string | undefined>(undefined);

  // Persistent user state
  const [history, setHistory] = useState<ScanHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('ecomerge_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [totalPoints, setTotalPoints] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('ecomerge_points');
      return saved ? parseInt(saved, 10) : 50; // 50 welcome points
    } catch {
      return 50;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ecomerge_history', JSON.stringify(history));
    } catch (e) {
      console.error('Error saving history to localStorage:', e);
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('ecomerge_points', totalPoints.toString());
    } catch (e) {
      console.error('Error saving points to localStorage:', e);
    }
  }, [totalPoints]);

  const handleAnalysisSuccess = (result: WasteAnalysisResult, imageBase64: string) => {
    setCurrentResult(result);
    setCurrentImage(imageBase64);

    const newItem: ScanHistoryItem = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
      result,
      userImage: imageBase64
    };

    setHistory((prev) => [newItem, ...prev]);
    setTotalPoints((prev) => prev + (result.ecoPoints || 20));

    // Scroll to result
    setTimeout(() => {
      const el = document.getElementById('analysisResultSection');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleSelectSample = (result: WasteAnalysisResult, imageUrl: string) => {
    setCurrentResult(result);
    setCurrentImage(imageUrl);

    // Scroll to result
    setTimeout(() => {
      const el = document.getElementById('analysisResultSection');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleSelectDirectoryItem = (item: WasteAnalysisResult) => {
    setCurrentResult(item);
    setCurrentImage(undefined);
    setActiveTab('scan');

    setTimeout(() => {
      const el = document.getElementById('analysisResultSection');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleClearHistory = () => {
    if (window.confirm('هل أنت تأكد من مسح سجل الفحص والنقاط؟')) {
      setHistory([]);
      setTotalPoints(50);
      localStorage.removeItem('ecomerge_history');
      localStorage.removeItem('ecomerge_points');
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAF9] text-[#1A2E26] flex flex-col font-['Tajawal',sans-serif]">
      {/* Navigation Bar */}
      <Navbar
        totalPoints={totalPoints}
        scanCount={history.length}
        onOpenCamera={() => setIsCameraOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Container */}
      <main className="flex-grow max-w-6xl w-full mx-auto px-4 py-6 sm:py-8 space-y-8">
        {activeTab === 'scan' && (
          <>
            {/* Hero Banner for Camera Launch */}
            <section className="bg-[#1A2E26] text-white rounded-[32px] p-6 sm:p-10 shadow-xl relative overflow-hidden border border-emerald-900/60">
              <div className="max-w-2xl relative z-10 space-y-4 text-right">
                <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-4 py-1.5 rounded-full text-xs font-mono font-bold border border-emerald-500/30">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-300" />
                  <span>LIVE AI ANALYSIS: GEMINI VISION</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight text-white">
                  صوّر النفايات ودَوِّرْهَـا بذكاء وسهولة! 📸
                </h2>

                <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed font-medium">
                  التقط صورة لأي قطعة منزلية، وسيتعرف عليها تطبيق <strong className="text-white underline decoration-green-400 decoration-2">دَوِّرْهَـا</strong> بالذكاء الاصطناعي فوراً، ويوجهك للحاوية والإجراء المعياري المعتمد لدى أمانة منطقة الرياض.
                </p>

                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    onClick={() => setIsCameraOpen(true)}
                    className="bg-green-600 hover:bg-green-500 text-white font-black py-4 px-8 rounded-2xl text-lg shadow-xl shadow-green-950/40 transition flex items-center justify-center gap-3 cursor-pointer active:scale-98"
                  >
                    <Camera className="w-6 h-6" />
                    <span>افتح الكاميرا للالتقاط المباشر</span>
                  </button>

                  <div className="text-xs text-emerald-200 font-medium px-4 py-3 bg-white/10 rounded-2xl backdrop-blur-xs flex items-center gap-2 justify-center sm:justify-start border border-white/10">
                    <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>تحليل فوري دقيق وموثوق بمقاييس أمانة الرياض</span>
                  </div>
                </div>
              </div>

              <div className="absolute left-6 bottom-0 text-9xl opacity-10 pointer-events-none hidden md:block">
                🌴
              </div>
            </section>

            {/* Analysis Result Displayed If Available */}
            {currentResult && (
              <section id="analysisResultSection">
                <div className="flex justify-between items-center mb-3 px-1">
                  <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" /> نتيجة التعرف بالذكاء الاصطناعي
                  </h3>
                  <button
                    onClick={() => setCurrentResult(null)}
                    className="text-xs text-stone-500 hover:text-stone-800 font-bold px-3 py-1 bg-stone-200/60 rounded-full transition"
                  >
                    إغلاق النتيجة ✕
                  </button>
                </div>

                <AnalysisResultCard
                  result={currentResult}
                  analyzedImage={currentImage}
                  onScanAnother={() => setIsCameraOpen(true)}
                />
              </section>
            )}

            {/* File Upload Zone */}
            <section>
              <FileUploadZone
                onAnalysisSuccess={handleAnalysisSuccess}
                onOpenCamera={() => setIsCameraOpen(true)}
              />
            </section>

            {/* Quick Sample Items Section */}
            <section>
              <SampleImagesSection onSelectSample={handleSelectSample} />
            </section>
          </>
        )}

        {/* Riyadh Bins Guide Tab */}
        {activeTab === 'bins' && <RiyadhBinsGuide />}

        {/* Waste Directory Tab */}
        {activeTab === 'directory' && (
          <WasteDirectory onSelectItem={handleSelectDirectoryItem} />
        )}

        {/* Eco Impact Tracker / History Tab */}
        {activeTab === 'history' && (
          <EcoImpactTracker
            history={history}
            totalPoints={totalPoints}
            onClearHistory={handleClearHistory}
            onSelectHistoryItem={(item) => {
              setCurrentResult(item.result);
              setCurrentImage(item.userImage);
              setActiveTab('scan');
            }}
          />
        )}
      </main>

      {/* Camera Modal Popup */}
      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onAnalysisSuccess={handleAnalysisSuccess}
      />

      {/* Footer */}
      <footer className="bg-[#1A2E26] text-emerald-100 text-xs py-8 border-t border-emerald-900 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-right">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-700 flex items-center justify-center text-white text-base font-bold shadow-xs">
              🌴
            </div>
            <div>
              <span className="font-black text-white text-sm">دَوِّرْهَـا (DAWERHA)</span>
              <p className="text-[10px] text-emerald-300 font-bold">مبادرة الفرز الذكي - أمانة منطقة الرياض</p>
            </div>
          </div>

          <p className="text-emerald-200/80 max-w-md leading-relaxed font-medium">
            تطبيق توعوي ذكي يدعم جهود الفرز من المصدر للارتقاء بنظافة واستدامة مدينة الرياض.
          </p>

          <div className="flex items-center gap-4 text-emerald-300 font-mono text-[11px]">
            <span className="flex items-center gap-1 font-sans font-bold">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" /> مدينة الرياض
            </span>
            <span>•</span>
            <span>© ٢٠٢٦ دَوِّرْهَـا</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
