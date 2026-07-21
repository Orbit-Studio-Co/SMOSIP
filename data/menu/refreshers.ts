import type { MenuItem } from "@/types/menu";

export const refreshers: MenuItem[] = [
  {
    slug: "lemon-mint",
    categoryId: "refreshers",
    price: 4000,
    badges: ["popular"],
    name: { en: "Lemon Mint", ku: "لیمۆ و پونگ", tr: "Limon Nane" },
    description: {
      en: "Fresh lemon and mint blended into a bright, zesty cooler.",
      ku: "لیمۆی تازە و پونگ تێکەڵکراو بۆ خواردنەوەیەکی ساردوخۆش و تامدار.",
      tr: "Taze limon ve nane ile hazırlanan canlı, ferahlatıcı bir içecek.",
    },
  },
  {
    slug: "mojito",
    categoryId: "refreshers",
    price: 5000,
    badges: ["popular"],
    name: { en: "Mojito", ku: "مۆجیتۆ", tr: "Mojito" },
    description: {
      en: "A virgin mojito with mint, lime, and soda over ice.",
      ku: "مۆجیتۆیەکی بێ ئەلکەحول لەگەڵ پونگ، لیمۆ و سۆدا بەسەر پەڵەبەفردا.",
      tr: "Nane, misket limonu ve sodayla hazırlanan alkolsüz bir mojito.",
    },
  },
  {
    slug: "passion-fruit",
    categoryId: "refreshers",
    price: 5000,
    name: { en: "Passion Fruit", ku: "پاشن فڕوت", tr: "Çarkıfelek Meyvesi" },
    description: {
      en: "Tropical passion fruit shaken into a tart, fragrant refresher.",
      ku: "میوەی پاشن فڕوتی گەرمسێری تێکەڵکراو بۆ خواردنەوەیەکی تووڕش و بۆنخۆش.",
      tr: "Tropikal çarkıfelek meyvesiyle hazırlanan ekşimsi, kokulu bir içecek.",
    },
  },
  {
    slug: "strawberry-lemonade",
    categoryId: "refreshers",
    price: 4500,
    name: { en: "Strawberry Lemonade", ku: "لیمۆنادەی تووتەفرەنگی", tr: "Çilekli Limonata" },
    description: {
      en: "Fresh lemonade blended with sweet, muddled strawberries.",
      ku: "لیمۆنادەی تازە تێکەڵکراو لەگەڵ تووتەفرەنگی شیرین.",
      tr: "Taze limonata ile tatlı, ezilmiş çileğin buluşması.",
    },
  },
  {
    slug: "peach-iced-tea",
    categoryId: "refreshers",
    price: 4500,
    name: { en: "Peach Iced Tea", ku: "چای ساردی هەولۆک", tr: "Şeftalili Buzlu Çay" },
    description: {
      en: "Black tea and ripe peach over ice, sweet and mellow.",
      ku: "چای ڕەش و هەولۆکی گەیشتوو بەسەر پەڵەبەفردا، شیرین و نەرم.",
      tr: "Buz üzerinde siyah çay ve olgun şeftali, tatlı ve yumuşak.",
    },
  },
  {
    slug: "mango-cooler",
    categoryId: "refreshers",
    price: 5000,
    name: { en: "Mango Cooler", ku: "کووڵەری مانگۆ", tr: "Mango Serinletici" },
    description: {
      en: "Ripe mango pureed into a smooth, sunny cooler.",
      ku: "مانگۆی گەیشتوو تێکەڵکراو بۆ خواردنەوەیەکی نەرم و ڕووناک.",
      tr: "Olgun mangonun pürüzsüz, güneşli bir içeceğe dönüşmüş hali.",
    },
  },
  {
    slug: "berry-sparkler",
    categoryId: "refreshers",
    price: 5500,
    badges: ["new"],
    name: { en: "Berry Sparkler", ku: "سپارکلەری بێری", tr: "Meyveli Soda" },
    description: {
      en: "Mixed berries and soda water for a fizzy, fruity lift.",
      ku: "تێکەڵەیەک لە بێری و ئاوی سۆدا بۆ خواردنەوەیەکی کەفدار و میوەیی.",
      tr: "Karışık kırmızı meyveler ve soda ile köpüklü, meyveli bir içecek.",
    },
  },
  {
    slug: "watermelon-refresher",
    categoryId: "refreshers",
    price: 5000,
    name: { en: "Watermelon Refresher", ku: "تازەکەرەوەی زوومەشک", tr: "Karpuz Ferahlatıcı" },
    description: {
      en: "Juicy watermelon and lime blended over crushed ice.",
      ku: "زوومەشکی ئاودار و لیمۆ تێکەڵکراو بەسەر پەڵەبەفری وردکراو.",
      tr: "Sulu karpuz ve misket limonu, kırılmış buzla harmanlandı.",
    },
  },
];
