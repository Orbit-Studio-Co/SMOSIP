import type { MenuItem } from "@/types/menu";

export const milkshakes: MenuItem[] = [
  {
    slug: "chocolate-milkshake",
    categoryId: "milkshakes",
    price: 5500,
    name: { en: "Chocolate", ku: "میلکشەیکی چۆکلێت", tr: "Çikolatalı Milkshake" },
    description: {
      en: "Rich chocolate ice cream blended thick and creamy.",
      ku: "بەستەڵەکی چۆکلێتی دەوڵەمەند تێکەڵکراو بۆ خواردنەوەیەکی چڕ و کرێمی.",
      tr: "Zengin çikolatalı dondurma ile hazırlanan koyu, kremamsı bir içecek.",
    },
  },
  {
    slug: "oreo-milkshake",
    categoryId: "milkshakes",
    price: 6000,
    badges: ["popular"],
    name: { en: "Oreo", ku: "میلکشەیکی ئۆریۆ", tr: "Oreo Milkshake" },
    description: {
      en: "Crushed Oreo cookies blended into a creamy vanilla base.",
      ku: "بسکویتی ئۆریۆی وردکراو تێکەڵکراو لەگەڵ بنەمایەکی کرێمی ڤانیلا.",
      tr: "Ezilmiş Oreo bisküvileri kremamsı vanilya tabanıyla harmanlandı.",
    },
  },
  {
    slug: "vanilla-milkshake",
    categoryId: "milkshakes",
    price: 5000,
    name: { en: "Vanilla", ku: "میلکشەیکی ڤانیلا", tr: "Vanilyalı Milkshake" },
    description: {
      en: "A timeless classic, thick, cold, and sweetly simple.",
      ku: "کلاسیکێکی هەمیشەیی، چڕ و سارد و بە سادەیی شیرین.",
      tr: "Zamansız bir klasik, koyu, soğuk ve tatlı sadelikte.",
    },
  },
  {
    slug: "lotus-milkshake",
    categoryId: "milkshakes",
    price: 6500,
    badges: ["popular"],
    name: { en: "Lotus", ku: "میلکشەیکی لۆتەس", tr: "Lotus Milkshake" },
    description: {
      en: "Caramelized Lotus biscuit blended with vanilla and a crumbled topping.",
      ku: "بسکویتی لۆتەسی کارامێلکراو تێکەڵ بە ڤانیلا و ڕووکەشێکی وردکراو.",
      tr: "Karamelize Lotus bisküvisi vanilya ile harmanlanıp üzeri kırıntıyla süslendi.",
    },
  },
  {
    slug: "strawberry-milkshake",
    categoryId: "milkshakes",
    price: 5500,
    name: { en: "Strawberry", ku: "میلکشەیکی تووتەفرەنگی", tr: "Çilekli Milkshake" },
    description: {
      en: "Fresh strawberries blended into a fruity, velvety shake.",
      ku: "تووتەفرەنگی تازە تێکەڵکراو بۆ شەیکێکی میوەیی و مەخمەڵین.",
      tr: "Taze çileklerle hazırlanan meyveli, kadifemsi bir shake.",
    },
  },
  {
    slug: "nutella-milkshake",
    categoryId: "milkshakes",
    price: 6500,
    name: { en: "Nutella", ku: "میلکشەیکی نۆتێلا", tr: "Nutella Milkshake" },
    description: {
      en: "Hazelnut chocolate spread blended into a decadent, creamy shake.",
      ku: "پەستەی چۆکلێتی فندق تێکەڵکراو بۆ شەیکێکی خۆش و کرێمی.",
      tr: "Fındık kreması ile hazırlanan zengin, kremamsı bir shake.",
    },
  },
  {
    slug: "pistachio-milkshake",
    categoryId: "milkshakes",
    price: 7000,
    badges: ["new"],
    name: { en: "Pistachio", ku: "میلکشەیکی فستق", tr: "Antep Fıstıklı Milkshake" },
    description: {
      en: "Roasted pistachio blended into a nutty, luxurious shake.",
      ku: "فستقی برژاو تێکەڵکراو بۆ شەیکێکی فستقی و بەنرخ.",
      tr: "Kavrulmuş Antep fıstığı ile hazırlanan zengin, kuruyemişli bir shake.",
    },
  },
  {
    slug: "caramel-milkshake",
    categoryId: "milkshakes",
    price: 6000,
    name: { en: "Caramel", ku: "میلکشەیکی کارامێل", tr: "Karamelli Milkshake" },
    description: {
      en: "Smooth caramel swirled through a thick vanilla base.",
      ku: "کارامێلی نەرم تێکەڵکراو لەناو بنەمایەکی چڕی ڤانیلا.",
      tr: "Yoğun vanilya tabanına karışan pürüzsüz karamel.",
    },
  },
];
