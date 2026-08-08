# ♻️ دوّرها (Dawerha) - الذكاء الاصطناعي لفرز النفايات 

[![Live Demo](https://img.shields.io/badge/Live_Demo-dawerha.ai.studio-10b981?style=for-the-badge&logo=google-chrome)](https://dawerha.ai.studio)
[![Gemini API](https://img.shields.io/badge/Powered_by-Gemini_AI-4285F4?style=for-the-badge&logo=google)](https://aistudio.google.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**دوّرها** هو تطبيق ويب ذكي وتفاعلي يهدف إلى مساعدة سكان مدينة الرياض (والمملكة بشكل عام) على الفرز الصحيح للنفايات المنزلية وإعادة استخدام السلع، وذلك بالاعتماد على **التعرف البصري بالذكاء الاصطناعي (Gemini Vision API)** ومطابقتها مع الإرشادات الرسمية.

![صورة افتراضية للمشروع](https://via.placeholder.com/800x400/10b981/ffffff?text=Dawerha+AI+App)

---

## 🌟 المميزات الرئيسية (Features)

*   **📸 التعرف الذكي بالكاميرا:** استخدم كاميرا هاتفك لتصوير أي عنصر (زجاجة، بطارية، كرتون)، وسيقوم الذكاء الاصطناعي بالتعرف عليه فوراً.
*   **🧠 مدعوم بـ Google Gemini:** يستخدم نموذج `gemini-1.5-flash` للتعرف السريع والدقيق على الصور وتحليلها.
*   **🏛️ مطابق لإرشادات الأمانة:** يقدم توجيهات فرز دقيقة بناءً على معايير "أمانة منطقة الرياض" (مثل استخدام الحاويات الزرقاء للتدوير، والخضراء للعضوي).
*   **👕 السلع الدائرية (الاقتصاد الدائري):** يشجع على إعادة الاستخدام من خلال اقتراح التبادل أو التبرع للأشياء الصالحة (مثل الملابس والأثاث) بدلاً من رميها.
*   **🔍 محرك بحث تفاعلي:** إمكانية البحث النصي السريع عن أي عنصر لمعرفة طريقة التخلص منه.
*   **📱 تصميم متجاوب (Responsive):** واجهة مستخدم عصرية وسهلة الاستخدام تعمل بسلاسة على الهواتف المحمولة وأجهزة الكمبيوتر.

---

## 🛠️ التقنيات المستخدمة (Tech Stack)

*   **الواجهة الأمامية (Frontend):** HTML5, Vanilla JavaScript.
*   **التصميم وتنسيق الواجهة:** Tailwind CSS (عبر CDN).
*   **الذكاء الاصطناعي (AI Backend):** Google Gemini Pro Vision API (REST API).
*   **تفاعلات المتصفح:** WebRTC (للوصول إلى الكاميرا الحية).

---

## 🚀 كيفية تشغيل المشروع محلياً (Local Setup)

لتشغيل هذا المشروع على جهازك الشخصي، اتبع الخطوات التالية:

### 1. استنساخ المستودع (Clone)
```bash
git clone [https://github.com/your-username/dawerha.git](https://github.com/your-username/dawerha.git)
cd dawerha
