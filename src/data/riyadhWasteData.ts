import { BinInfo, SampleWasteItem, WasteAnalysisResult } from "../types";

export const RIYADH_BINS: BinInfo[] = [
  {
    id: "recycling",
    colorName: "الحاوية الزرقاء / الصفراء",
    colorHex: "#2563eb",
    badgeBg: "bg-blue-100",
    badgeText: "text-blue-800",
    icon: "♻️",
    title: "المواد القابلة للإعادة التدوير",
    allowedItems: ["عبوات البلاستيك والمعادن", "العلب الألومنيوم والغازية", "الكرتون المقوى والورق الشفاف", "العلب الورقية والكرتونية Clean"],
    forbiddenItems: ["بقوة الأطعمة المبتلة", "المناديل المستعملة", "الزجاج المكسور المصحوب بخطر"],
    instructions: "تفريغ العبوات من السوائل تماماً، وضغط علب البلاستيك والكرتون لتوفير المساحة وتسهيل عملية النقل والتفرقة.",
    riyadhLocations: "منتشرة في الأحياء السكنية والشوارع الرئيسية ضمن مبادرة أمانة منطقة الرياض للفرز من المصدر."
  },
  {
    id: "organic",
    colorName: "الحاوية الخضراء",
    colorHex: "#16a34a",
    badgeBg: "bg-green-100",
    badgeText: "text-green-800",
    icon: "🍎",
    title: "النفايات العضوية وبقايا الأطعمة",
    allowedItems: ["بقايا الطعام والفواكه والخضار", "تفل القهوة وأكياس الشاي", "قشور البيض والمكسرات", "النفايات النباتية الصغيرة"],
    forbiddenItems: ["أكياس البلاستيك غير القابلة للتحلل", "الأجهزة والمعادن", "المواد الكيميائية"],
    instructions: "وضعها في أكياس مخصصة ومحكمة الإغلاق. تدعم أمانة الرياض تحويل النفايات العضوية إلى سماد عضوي للحدائق والأشجار.",
    riyadhLocations: "المناطق السكنية المشمولة بنظام الفرز من المصدر والمطاعم المعتمدة."
  },
  {
    id: "textiles",
    colorName: "حاويات الجمعيات الخيرية",
    colorHex: "#059669",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-800",
    icon: "👕",
    title: "الملابس والأقمشة والأحذية",
    allowedItems: ["الثياب والعبايات والقمصان", "الأحذية والحقائب السليمة", "المفارش والأغطية القطنية"],
    forbiddenItems: ["الأقمشة الملوثة بالكيميائيات", "الملابس التالفة جداً المبتلة"],
    instructions: "غسل وتغليف الملابس في أكياس نظيفة قبل إيداعها في الحاوية ليتم الاستفادة منها عبر الجمعيات الخيرية المعتمدة بالرياض.",
    riyadhLocations: "أمام المساجد، المراكز التجارية، والحدائق العامة بالتنسيق مع جمعية كسوة وباقي الجمعيات."
  },
  {
    id: "hazardous",
    colorName: "نقاط تجميع النفايات الخطرة",
    colorHex: "#dc2626",
    badgeBg: "bg-red-100",
    badgeText: "text-red-800",
    icon: "🔋",
    title: "النفايات الخطرة والإلكترونيات",
    allowedItems: ["البطاريات الجافة والليثيوم", "الأجهزة الإلكترونية والهواتف", "مصابيح الفلورسنت", "عبوات المواد الكيميائية والدهانات"],
    forbiddenItems: ["الرمي في الحاويات السكنية العادية"],
    instructions: "عدم إلقائها في الحاويات العادية إطلاقاً لمنع الحرائق والتلوث. تسلم لمراكز التجميع أو المتاجر المشاركة.",
    riyadhLocations: "مراكز تجميع النفايات الخاصة في أمانة الرياض والمتاجر الكبرى (مثل جرير وإكسترا لتدوير الإلكترونيات)."
  }
];

export const SAMPLE_WASTE_ITEMS: SampleWasteItem[] = [
  {
    id: "sample-plastic-bottle",
    title: "زجاجة مياه بلاستيكية",
    category: "تدوير",
    icon: "🥤",
    imageUrl: "https://images.unsplash.com/photo-1527016021513-b09758b7773e?w=600&auto=format&fit=crop&q=80",
    presetResult: {
      itemName: "زجاجة مياه بلاستيكية (PET 1)",
      category: "plastic_recyclable",
      categoryName: "إعادة تدوير",
      containerColor: "الحاوية الزرقاء / الصفراء للتدوير",
      containerHex: "#2563eb",
      icon: "♻️",
      instruction: "فرّغ الزجاجة تماماً من المياه أو السوائل، واضغطها كلياً لتوفير المساحة، ثم أزل الغطاء وضعهما في حاوية إعادة التدوير.",
      tips: "يمكنك إعادة تدوير البلاستيك رقم 1 عدة مرات لتوفير 70% من الطاقة مقارنة بالإنتاج الجديد.",
      ecoPoints: 20,
      recyclabilityScore: 98,
      co2SavedKg: "0.18 كجم",
      confidence: 99,
      riyadhPolicyNote: "معتمدة ضمن مبادرة أمانة منطقة الرياض للفرز من المصدر - الفئة الزرقاء."
    }
  },
  {
    id: "sample-cardboard",
    title: "صندوق كرتون مقوى",
    category: "تدوير",
    icon: "📦",
    imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&auto=format&fit=crop&q=80",
    presetResult: {
      itemName: "صندوق كرتون مقوى شحن",
      category: "plastic_recyclable",
      categoryName: "إعادة تدوير",
      containerColor: "الحاوية الزرقاء للورق والكرتون",
      containerHex: "#2563eb",
      icon: "📦",
      instruction: "فكك الصندوق وقم بطيه ومسطحته بالكامل حتى لا يشغل مساحة كبيرة، وإذا كان عليه شريط لاصق بلاستيكي يفضل إزالته.",
      tips: "طي الكرتون يحافظ على النظافة العامة ويقلل عدد رحلات شاحنات التجميع بنسبة 35%.",
      ecoPoints: 25,
      recyclabilityScore: 95,
      co2SavedKg: "0.45 كجم",
      confidence: 97,
      riyadhPolicyNote: "الكرتون النظيف تماماً يوجه فوراً لمصانع إعادة التدوير بالرياض."
    }
  },
  {
    id: "sample-organic-food",
    title: "بقايا خضار وفواكه",
    category: "عضوي",
    icon: "🍎",
    imageUrl: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&auto=format&fit=crop&q=80",
    presetResult: {
      itemName: "بقايا أطعمة وخضروات عضوية",
      category: "organic",
      categoryName: "نفايات عضوية",
      containerColor: "الحاوية الخضراء للنفايات العضوية",
      containerHex: "#16a34a",
      icon: "🥗",
      instruction: "تخلص من العبوات البلاستيكية المغلفة واجمع بقايا الطعام في كيس العضوي المحكم، ثم ضعه في الحاوية الخضراء المخصصة.",
      tips: "تُحوّل أمانة الرياض النفايات العضوية إلى سماد طبيعي غني لزيادة المساحات الخضراء في مشروع الرياض الخضراء.",
      ecoPoints: 15,
      recyclabilityScore: 90,
      co2SavedKg: "0.30 كجم",
      confidence: 96,
      riyadhPolicyNote: "تساهم في تحقيق هدف مبادرة الرياض الخضراء وتحويل النفايات العضوية لسماد غني."
    }
  },
  {
    id: "sample-battery",
    title: "بطاريات جافة مستهلكة",
    category: "خطرة",
    icon: "🔋",
    imageUrl: "https://images.unsplash.com/photo-1619725002198-6a689b72f41d?w=600&auto=format&fit=crop&q=80",
    presetResult: {
      itemName: "بطاريات جافة / ليثيوم مستعملة",
      category: "hazardous",
      categoryName: "نفايات خطرة",
      containerColor: "نقطة تجميع النفايات الإلكترونية والخطرة",
      containerHex: "#dc2626",
      icon: "⚡",
      instruction: "تحذير: لا ترمها في الحاوية العادية مطلقاً! اعزل الأطراف بشريط لاصق وسلمها لنقاط تجميع البطاريات في المراكز التجارية والمتاجر المشاركة.",
      tips: "البطاريات تحتوي على حمض ومركبات ثقيلة قد تتسرب للتربة والمياه الجوفية عند التخلص العشوائي.",
      ecoPoints: 40,
      recyclabilityScore: 85,
      co2SavedKg: "0.60 كجم",
      confidence: 98,
      riyadhPolicyNote: "تتطلب تسليماً خاصاً وفق ضوابط السلامة البيئية لأمانة منطقة الرياض."
    }
  },
  {
    id: "sample-clothes",
    title: "ملابس وثياب قديمة",
    category: "تبرع وتدوير",
    icon: "👕",
    imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80",
    presetResult: {
      itemName: "ملابس وأقمشة مستعملة",
      category: "reuse_textile",
      categoryName: "إعادة استخدام وتبرع",
      containerColor: "حاويات الملابس التابعة للجمعيات الخيرية",
      containerHex: "#059669",
      icon: "🧵",
      instruction: "تأكد من نظافة وجفاف الملابس، أغلق الأزرار والسحابات، وضعها في كيس نظيف وأودعها في حاوية الملابس الخيرية المعتمدة.",
      tips: "إعادة استخدام قطعة ملابس واحدة يقلل من استهلاك 2700 لتر من الماء المستخدم في زراعة القطن.",
      ecoPoints: 35,
      recyclabilityScore: 92,
      co2SavedKg: "1.20 كجم",
      confidence: 95,
      riyadhPolicyNote: "مبادرة بالتعاون مع الجمعيات الخيرية المرخصة في أمانة منطقة الرياض."
    }
  },
  {
    id: "sample-glass-jar",
    title: "مرطبان زجاجي",
    category: "زجاج",
    icon: "🥛",
    imageUrl: "https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=600&auto=format&fit=crop&q=80",
    presetResult: {
      itemName: "مرطبان / عبوة زجاجية شفافة",
      category: "glass",
      categoryName: "زجاج قابل للتدوير",
      containerColor: "الحاوية المخصصة للزجاج / التدوير",
      containerHex: "#2563eb",
      icon: "🥛",
      instruction: "اغسل المرطبان من أثر الطعام، افصل الغطاء المعدني، وضعه بحذر في حاوية التدوير. إذا كان مكسوراً قم بتغليفه بورق مقوى لحماية العاملين.",
      tips: "الزجاج مادة قابلة لإعادة التدوير بنسبة 100% لمرات لا نهائية دون أن تفقد جودتها.",
      ecoPoints: 25,
      recyclabilityScore: 100,
      co2SavedKg: "0.50 كجم",
      confidence: 97,
      riyadhPolicyNote: "الزجاج النظيف يدعم خطوط المعالجة المباشرة بالمدينة الصناعية بالرياض."
    }
  }
];

export const DIRECTORY_ITEMS: WasteAnalysisResult[] = [
  ...SAMPLE_WASTE_ITEMS.map(item => item.presetResult),
  {
    itemName: "علبة ألومنيوم للمشروبات الغازية",
    category: "plastic_recyclable",
    categoryName: "إعادة تدوير",
    containerColor: "الحاوية الزرقاء / الصفراء للتدوير",
    containerHex: "#2563eb",
    icon: "🥫",
    instruction: "اشطف العلبة من أثر السكر والمشروب، واضغط العلبة بيدك أو ببدالك ثم ضعها في حاوية إعادة التدوير.",
    tips: "تدوير علبة ألومنيوم واحدة يوفر طاقة تكفي لتشغيل التلفزيون لمدة 3 ساعات!",
    ecoPoints: 20,
    recyclabilityScore: 99,
    co2SavedKg: "0.22 كجم",
    confidence: 100,
    riyadhPolicyNote: "الألومنيوم من أعلى المواد قيمة في معالجة الفرز بأمانة الرياض."
  },
  {
    itemName: "أجهزة كمبيوتر وجوالات قديمة",
    category: "e_waste",
    categoryName: "نفايات إلكترونية",
    containerColor: "مراكز تدوير الأجهزة الإلكترونية",
    containerHex: "#4f46e5",
    icon: "💻",
    instruction: "امسح كافة بياناتك الشخصية أولاً، وسلم الجوال أو الحاسب لمراكز الاستلام المعتمدة أو معارض جرير وإكسترا بالرياض.",
    tips: "الأجهزة الإلكترونية تحتوي على معادن ثمينة كالذهب والفضة والنحاس يمكن استخلاصها بأمان.",
    ecoPoints: 50,
    recyclabilityScore: 88,
    co2SavedKg: "2.50 كجم",
    confidence: 98,
    riyadhPolicyNote: "يتم تسليمها للمصانع المرخصة من وزارة البيئة وأمانة الرياض."
  },
  {
    itemName: "أكياس تسوق بلاستيكية خفيفة",
    category: "general_waste",
    categoryName: "نفايات عامة / تقليل الاستهلاك",
    containerColor: "الحاوية السوداء أو إعادة الاستخدام",
    containerHex: "#4b5563",
    icon: "🛍️",
    instruction: "استخدم الأكياس القماشية المتعددة الاستخدام. الأكياس الخفيفة جداً تسبب تلوثاً ويصعب فرزها لذا يفضل جمعها معاً وتثبيتها.",
    tips: "احرص على أخذ أكياس تسوق قماشية معك عند التسوق في المتاجر الكبرى.",
    ecoPoints: 10,
    recyclabilityScore: 40,
    co2SavedKg: "0.05 كجم",
    confidence: 90,
    riyadhPolicyNote: "توجيهات أمانة الرياض تشجع التحول للأكياس القماشية الصديقة للبيئة."
  }
];
