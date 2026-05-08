export const translations = {
  en: { app:"World Map Roulette", spin:"Spin", normal:"Normal", mystery:"Mystery", settings:"Settings", sound:"Sound", stats:"Statistics", discovered:"Countries discovered", spins:"Total spins", learnMore:"Learn More", guess:"Guess the country", reveal:"Reveal", language:"Language", capital:"Capital", population:"Population", currency:"Currency", officialLanguage:"Official language", timezone:"Timezone", daily:"Daily Challenge", fullscreen:"Fullscreen" },
  ar: { app:"روليت خريطة العالم", spin:"ابدأ الدوران", normal:"عادي", mystery:"غموض", settings:"الإعدادات", sound:"الصوت", stats:"الإحصائيات", discovered:"الدول المكتشفة", spins:"إجمالي الدورانات", learnMore:"اعرف المزيد", guess:"خمن الدولة", reveal:"كشف", language:"اللغة", capital:"العاصمة", population:"عدد السكان", currency:"العملة", officialLanguage:"اللغة الرسمية", timezone:"المنطقة الزمنية", daily:"التحدي اليومي", fullscreen:"ملء الشاشة" }
} as const;
export type Lang = keyof typeof translations;
