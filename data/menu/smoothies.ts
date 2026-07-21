import type { MenuItem } from "@/types/menu";

export const smoothies: MenuItem[] = [
  {
    slug: "mango-smoothie",
    categoryId: "smoothies",
    price: 5500,
    badges: ["popular"],
    name: { en: "Mango", ku: "سمووزی مانگۆ", tr: "Mango Smoothie" },
    description: {
      en: "Ripe mango blended thick and smooth, naturally sweet.",
      ku: "مانگۆی گەیشتوو تێکەڵکراو بۆ خواردنەوەیەکی چڕ و بە سروشتی شیرین.",
      tr: "Olgun mango ile hazırlanan koyu, doğal tatlılıkta bir içecek.",
    },
  },
  {
    slug: "berry-smoothie",
    categoryId: "smoothies",
    price: 6000,
    name: { en: "Berry", ku: "سمووزی بێری", tr: "Meyveli Smoothie" },
    description: {
      en: "A mix of berries blended into a bold, fruity smoothie.",
      ku: "تێکەڵەیەک لە بێری تێکەڵکراو بۆ سمووزیەکی تامدار و میوەیی.",
      tr: "Karışık kırmızı meyvelerle hazırlanan yoğun, meyveli bir smoothie.",
    },
  },
  {
    slug: "banana-smoothie",
    categoryId: "smoothies",
    price: 5000,
    name: { en: "Banana", ku: "سمووزی مۆز", tr: "Muzlu Smoothie" },
    description: {
      en: "Creamy banana blended with milk for a simple, wholesome sip.",
      ku: "مۆزی کرێمی تێکەڵکراو لەگەڵ شیر بۆ خواردنەوەیەکی ساکار و تەندروست.",
      tr: "Süt ile hazırlanan kremamsı, sade ve besleyici bir muz smoothie.",
    },
  },
  {
    slug: "tropical-smoothie",
    categoryId: "smoothies",
    price: 6500,
    name: { en: "Tropical", ku: "سمووزی گەرمسێری", tr: "Tropikal Smoothie" },
    description: {
      en: "Mango, pineapple, and passion fruit blended into an island escape.",
      ku: "مانگۆ، ئەنانەس و پاشن فڕوت تێکەڵکراو بۆ گەشتێکی گەرمسێری.",
      tr: "Mango, ananas ve çarkıfelek meyvesinin tropikal buluşması.",
    },
  },
  {
    slug: "avocado-smoothie",
    categoryId: "smoothies",
    price: 6000,
    name: { en: "Avocado", ku: "سمووزی ئەڤۆکادۆ", tr: "Avokado Smoothie" },
    description: {
      en: "Creamy avocado blended with milk and a touch of honey.",
      ku: "ئەڤۆکادۆی کرێمی تێکەڵکراو لەگەڵ شیر و کەمێک هەنگوین.",
      tr: "Süt ve bir tutam balla hazırlanan kremamsı avokado.",
    },
  },
  {
    slug: "strawberry-banana-smoothie",
    categoryId: "smoothies",
    price: 5500,
    name: { en: "Strawberry Banana", ku: "سمووزی تووتەفرەنگی و مۆز", tr: "Çilek Muz Smoothie" },
    description: {
      en: "Strawberry and banana blended into a classic fruity favorite.",
      ku: "تووتەفرەنگی و مۆز تێکەڵکراو بۆ خۆشترین دڵخوازی میوەیی.",
      tr: "Çilek ve muzun klasik ve sevilen buluşması.",
    },
  },
  {
    slug: "green-detox-smoothie",
    categoryId: "smoothies",
    price: 6500,
    badges: ["new"],
    name: { en: "Green Detox", ku: "سمووزی سەوز", tr: "Yeşil Detoks" },
    description: {
      en: "Spinach, green apple, and cucumber blended for a fresh reset.",
      ku: "ئیسپاناخ، سێوی سەوز و خیار تێکەڵکراو بۆ ئارامییەکی تازە.",
      tr: "Ispanak, yeşil elma ve salatalıkla hazırlanan tazeleyici bir karışım.",
    },
  },
  {
    slug: "peach-smoothie",
    categoryId: "smoothies",
    price: 5500,
    name: { en: "Peach", ku: "سمووزی هەولۆک", tr: "Şeftali Smoothie" },
    description: {
      en: "Sweet ripe peach blended smooth and fragrant.",
      ku: "هەولۆکی شیرین و گەیشتوو تێکەڵکراو بۆ خواردنەوەیەکی نەرم و بۆنخۆش.",
      tr: "Tatlı, olgun şeftali ile hazırlanan pürüzsüz, kokulu bir smoothie.",
    },
  },
];
