import React, { useEffect, useRef, useState } from 'react';
import { Camera, X, RefreshCw, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { WasteAnalysisResult } from '../types';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalysisSuccess: (result: WasteAnalysisResult, imageBase64: string) => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({
  isOpen,
  onClose,
  onAnalysisSuccess
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusText, setStatusText] = useState('ضع العنصر داخل الإطار واضغط "التقاط الصورة"');

  // Start Camera Stream
  const initCamera = async (mode: 'environment' | 'user' = facingMode) => {
    setErrorMessage(null);
    setStatusText('جاري تشغيل الكاميرا...');

    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: mode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
      setStatusText('ضع العنصر المراد التخلص منه في وسط الإطار ثم انقر على التقاط');
    } catch (err: any) {
      console.error('Camera access error:', err);
      setErrorMessage(
        'تعذر تشغيل الكاميرا. يرجى التأكد من منح الإذن للمتصفح بالوصول للكاميرا أو تجربة رفع صورة من الجهاز.'
      );
    }
  };

  useEffect(() => {
    if (isOpen) {
      initCamera(facingMode);
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsAnalyzing(false);
    setErrorMessage(null);
  };

  const toggleCameraFacing = () => {
    const nextMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextMode);
    initCamera(nextMode);
  };

  const handleCaptureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current || isAnalyzing) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context || video.videoWidth === 0) return;

    setIsAnalyzing(true);
    setStatusText('جاري التقاط الصورة وتجهيزها لارسالها لنظام Gemini AI...');

    // Draw video frame to canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Get Base64 image
    const imageBase64 = canvas.toDataURL('image/jpeg', 0.85);

    try {
      setStatusText('جاري تحليل الصورة عبر Gemini AI ومطابقتها مع معايير أمانة الرياض...');

      const response = await fetch('/api/analyze-waste', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageBase64,
          mimeType: 'image/jpeg'
        })
      });

      const resData = await response.json();

      if (resData.success && resData.data) {
        stopCamera();
        onClose();
        onAnalysisSuccess(resData.data, imageBase64);
      } else {
        throw new Error(resData.error || 'تعذر التعرف على النتيجة من الذكاء الاصطناعي');
      }
    } catch (err: any) {
      console.error('Analysis error:', err);
      setErrorMessage(
        err.message || 'حدث خطأ أثناء تحليل الصورة بواسطة Gemini. يرجى إعادة المحاولة.'
      );
      setStatusText('فشل التحليل، جرب التقاط صورة أوضح مع إضاءة جيدة.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-stone-950/85 z-50 backdrop-blur-md flex flex-col justify-center items-center p-3 sm:p-4">
      {/* Hidden Canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />

      <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[85vh] max-h-[700px] border border-stone-100">
        {/* Modal Header */}
        <div className="bg-stone-900 text-white p-4 flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h3 className="font-bold text-sm sm:text-base flex items-center gap-1.5">
              <span>الكاميرا المباشرة</span>
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30 font-medium">
                Gemini Vision Live
              </span>
            </h3>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleCameraFacing}
              title="تبديل الكاميرا"
              className="text-stone-400 hover:text-white p-2 rounded-xl hover:bg-stone-800 transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                stopCamera();
                onClose();
              }}
              className="text-stone-400 hover:text-red-400 p-2 rounded-xl hover:bg-stone-800 transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Video Viewfinder */}
        <div className="relative bg-black flex-grow overflow-hidden flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`w-full h-full object-cover ${
              facingMode === 'user' ? 'scale-x-[-1]' : ''
            }`}
          />

          {/* Guide frame overlay */}
          <div className="absolute inset-8 sm:inset-10 border-2 border-dashed border-emerald-400/70 rounded-3xl pointer-events-none flex flex-col justify-between p-4 shadow-inner">
            <div className="flex justify-between">
              <div className="w-5 h-5 border-t-4 border-r-4 border-emerald-400 rounded-tr-lg" />
              <div className="w-5 h-5 border-t-4 border-l-4 border-emerald-400 rounded-tl-lg" />
            </div>
            <div className="text-center bg-black/50 backdrop-blur-xs text-emerald-200 text-xs py-1 px-3 rounded-full mx-auto font-medium">
              ضع قطعة النفايات هنا
            </div>
            <div className="flex justify-between">
              <div className="w-5 h-5 border-b-4 border-r-4 border-emerald-400 rounded-br-lg" />
              <div className="w-5 h-5 border-b-4 border-l-4 border-emerald-400 rounded-bl-lg" />
            </div>
          </div>

          {/* Analyzing Overlay */}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mb-4 animate-bounce">
                <Sparkles className="w-8 h-8 text-emerald-400 animate-spin" />
              </div>
              <h4 className="text-lg font-bold mb-1 text-emerald-300">جاري تحليل الذكاء الاصطناعي...</h4>
              <p className="text-xs text-stone-300 max-w-xs">{statusText}</p>
            </div>
          )}
        </div>

        {/* Status and Action Panel */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 text-center">
          {errorMessage ? (
            <div className="mb-3 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2 text-right">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
              <div>
                <p className="font-bold">تنبيه:</p>
                <p>{errorMessage}</p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-stone-600 mb-3 font-medium flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              {statusText}
            </p>
          )}

          <button
            onClick={handleCaptureAndAnalyze}
            disabled={isAnalyzing || !stream}
            className={`w-full py-3.5 sm:py-4 rounded-2xl font-bold text-base transition flex items-center justify-center gap-2 shadow-md cursor-pointer ${
              isAnalyzing || !stream
                ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white shadow-green-600/20 active:scale-98'
            }`}
          >
            <Camera className="w-5 h-5" />
            <span>التقاط الصورة وتحليل الفرز</span>
          </button>
        </div>
      </div>
    </div>
  );
};
