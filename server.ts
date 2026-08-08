import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON with large limits for image base64
  app.use(express.json({ limit: "25mb" }));

  // Initialize Gemini AI Client lazily or when API route is called
  const getGeminiAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in environment variables.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health check route
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "EcoMerge Riyadh Waste Analyzer API" });
  });

  // AI Waste Analysis Route
  app.post("/api/analyze-waste", async (req, res) => {
    try {
      const { image, mimeType = "image/jpeg", notes } = req.body;

      if (!image) {
        return res.status(400).json({
          error: "يرجى تزويد صورة للتحليل (Please provide a base64 image)",
        });
      }

      const ai = getGeminiAI();

      // Clean base64 string if data URL prefix exists
      const base64Data = image.includes("base64,")
        ? image.split("base64,")[1]
        : image;

      const systemInstruction = `
أنت خبير ذكاء اصطناعي متخصص في فرز وإدارة النفايات المنزلية وفق معايير وتوجيهات أمانة منطقة الرياض (المملكة العربية السعودية) ومبادرة الفرز من المصدر.
مهنتك تحديد نوع النفايات المعروضة في الصورة بدقة وتوجيه المواطن والمقيم بالطريقة الصحيحة للتعامل معها وحفظ المظهر الحضاري للرياض.

يجب أن تعيد كائن JSON باللغة العربية الفصحى الواضحة والجميلة يحتوي على المفاتيح التالية:
- itemName: اسم العنصر المحدد بدقة (مثال: "زجاجة بلاستيك مياه", "صندوق كرتون مقوى", "بقوة طعام عضوي", "بطارية جافة", "ملابس قديمة", "عبوة معدنية ألومنيوم", "زجاجة زجاجية").
- category: إحدى الفئات التالية فقط: ["plastic_recyclable", "organic", "hazardous", "reuse_textile", "glass", "e_waste", "general_waste"]
- categoryName: اسم الفئة بالعربية (مثال: "إعادة تدوير", "نفايات عضوية", "نفايات خطرة", "إعادة استخدام وتبرع", "زجاج", "نفايات إلكترونية", "نفايات عامة")
- containerColor: وصف حاوية أمانة الرياض المخصصة لهذا العنصر (مثال: "الحاوية الزرقاء / الصفراء للتدوير", "الحاوية الخضراء للنفايات العضوية", "الحاوية السوداء للنفايات العامة", "نقاط تجميع المواد الخطرة المعتمدة", "حاويات الجمعيات الخيرية للملابس").
- containerHex: كود اللون المناسب للعرض (مثال: "#2563eb" للتدوير، "#16a34a" للعضوي، "#dc2626" للخطرة، "#059669" للملابس، "#374151" للعامة).
- icon: إيموجي ممثل للعنصر (مثال: ♻️, 📦, 🍎, 🔋, 👕, 🥛, 💻, 🗑️).
- instruction: تعليمات تفصيلية خطوة بخطوة للتخلص الصحيح حسب معايير أمانة الرياض (مثال: غسل العبوة، ضغط الكرتون، التفريغ من السوائل، إلخ).
- tips: نصيحة بيئية ذكية ومباشرة لتقليل الهدر والاستفادة.
- ecoPoints: عدد نقاط المكافأة التقديرية (رقم صحيح بين 10 و 50).
- recyclabilityScore: نسبة قابلية التدوير برقم (من 0 إلى 100).
- co2SavedKg: تقييم الوفر في انبعاثات الكربون (مثال: "0.35 كجم").
- confidence: نسبة ثقة الذكاء الاصطناعي برقم (من 80 إلى 100).
- riyadhPolicyNote: ملاحظة مرجعية توعوية من معايير أمانة منطقة الرياض.
      `;

      const promptText = notes
        ? `حلل هذه الصورة وحدد نوع النفايات وطريقة التخلص منها وفق معايير أمانة منطقة الرياض. ملاحظة إضافية من المستخدم: ${notes}`
        : "تعرف على النفايات الموجودة في هذه الصورة وحدد طريقة التخلص المناسبة مع توجيهات أمانة منطقة الرياض.";

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: mimeType || "image/jpeg",
                data: base64Data,
              },
            },
            {
              text: promptText,
            },
          ],
        },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              itemName: { type: Type.STRING },
              category: { type: Type.STRING },
              categoryName: { type: Type.STRING },
              containerColor: { type: Type.STRING },
              containerHex: { type: Type.STRING },
              icon: { type: Type.STRING },
              instruction: { type: Type.STRING },
              tips: { type: Type.STRING },
              ecoPoints: { type: Type.INTEGER },
              recyclabilityScore: { type: Type.INTEGER },
              co2SavedKg: { type: Type.STRING },
              confidence: { type: Type.INTEGER },
              riyadhPolicyNote: { type: Type.STRING },
            },
            required: [
              "itemName",
              "category",
              "categoryName",
              "containerColor",
              "icon",
              "instruction",
              "ecoPoints",
            ],
          },
        },
      });

      const jsonText = response.text || "{}";
      const resultData = JSON.parse(jsonText);

      return res.json({
        success: true,
        data: resultData,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error("Error in /api/analyze-waste:", error);
      return res.status(500).json({
        success: false,
        error:
          error.message ||
          "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي Gemini. يرجى المحاولة مرة أخرى.",
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EcoMerge Riyadh Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
