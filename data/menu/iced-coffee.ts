import type { MenuItem } from "@/types/menu";

export const icedCoffee: MenuItem[] = [
  {
    slug: "iced-latte",
    categoryId: "iced-coffee",
    price: 4000,
    name: { en: "Iced Latte", ku: "لاتێی سارد", tr: "Buzlu Latte" },
    description: {
      en: "Espresso and cold milk over ice for an easy, everyday sip.",
      ku: "ئێسپرێسۆ و شیری سارد بەسەر پەڵەبەفردا بۆ تامێکی ساکار و ڕۆژانە.",
      tr: "Buz üzerinde espresso ve soğuk süt, kolay bir günlük içim.",
    },
  },
  {
    slug: "iced-americano",
    categoryId: "iced-coffee",
    price: 4000,
    name: { en: "Iced Americano", ku: "ئەمریکانۆی سارد", tr: "Buzlu Amerikano" },
    description: {
      en: "Espresso and cold water over ice, crisp and refreshing.",
      ku: "ئێسپرێسۆ و ئاوی سارد بەسەر پەڵەبەفردا، ساردوخۆش و ئارامبەخش.",
      tr: "Buz üzerinde espresso ve soğuk su, ferahlatıcı ve canlandırıcı.",
    },
  },
  {
    slug: "iced-spanish-latte",
    categoryId: "iced-coffee",
    price: 5500,
    badges: ["popular"],
    name: { en: "Iced Spanish Latte", ku: "لاتێی ئیسپانی سارد", tr: "Buzlu İspanyol Latte" },
    description: {
      en: "Chilled espresso with condensed milk for a silky, sweet iced cup.",
      ku: "ئێسپرێسۆی ساردکراوە لەگەڵ شیری چڕکراوە بۆ فینجانێکی سارد و شیرین.",
      tr: "Yoğunlaştırılmış sütle hazırlanan ipeksi, tatlı ve soğuk bir espresso.",
    },
  },
  {
    slug: "iced-mocha",
    categoryId: "iced-coffee",
    price: 5500,
    name: { en: "Iced Mocha", ku: "مۆکای سارد", tr: "Buzlu Mokka" },
    description: {
      en: "Espresso, cold milk, and chocolate over ice for a rich treat.",
      ku: "ئێسپرێسۆ، شیری سارد و چۆکلێت بەسەر پەڵەبەفردا بۆ تامێکی دەوڵەمەند.",
      tr: "Buz üzerinde espresso, soğuk süt ve çikolatanın zengin buluşması.",
    },
  },
  {
    slug: "cold-brew",
    categoryId: "iced-coffee",
    price: 5000,
    badges: ["popular"],
    name: { en: "Cold Brew", ku: "کۆڵد برو", tr: "Cold Brew" },
    description: {
      en: "Slow-steeped for 18 hours for a smooth, low-acid, bold coffee.",
      ku: "بۆ ١٨ کاتژمێر بە هێواشی چێشتراوە بۆ قاوەیەکی نەرم و بەهێز.",
      tr: "18 saat yavaşça demlenmiş, yumuşak ve düşük asitli güçlü bir kahve.",
    },
  },
  {
    slug: "nitro-coffee",
    categoryId: "iced-coffee",
    price: 6000,
    badges: ["new"],
    name: { en: "Nitro Coffee", ku: "قاوەی نایتڕۆ", tr: "Nitro Kahve" },
    description: {
      en: "Cold brew infused with nitrogen for a cascading, creamy texture.",
      ku: "کۆڵد برو تێکەڵکراو بە نایترۆجین بۆ کەفێکی نەرم و کرێمی.",
      tr: "Nitrojenle zenginleştirilmiş cold brew, kadifemsi ve köpüklü bir doku.",
    },
  },
  {
    slug: "iced-caramel-latte",
    categoryId: "iced-coffee",
    price: 5500,
    badges: ["popular"],
    name: { en: "Iced Caramel Latte", ku: "لاتێی کارامێلی سارد", tr: "Buzlu Karamel Latte" },
    description: {
      en: "Chilled espresso and milk swirled with smooth caramel over ice.",
      ku: "ئێسپرێسۆ و شیری سارد تێکەڵ بە کارامێلی نەرم بەسەر پەڵەبەفردا.",
      tr: "Buz üzerinde espresso, süt ve yumuşak karamelin buluşması.",
    },
  },
  {
    slug: "iced-cappuccino",
    categoryId: "iced-coffee",
    price: 4500,
    name: { en: "Iced Cappuccino", ku: "کاپوچینۆی سارد", tr: "Buzlu Kapuçino" },
    description: {
      en: "A chilled take on our classic cappuccino, light and frothy.",
      ku: "وەشانێکی ساردی کاپوچینۆی کلاسیکمان، سووک و کەفدار.",
      tr: "Klasik kapuçinomuzun soğuk ve köpüklü hali.",
    },
  },
  {
    slug: "iced-vanilla-latte",
    categoryId: "iced-coffee",
    price: 5500,
    name: { en: "Iced Vanilla Latte", ku: "لاتێی ڤانیلای سارد", tr: "Buzlu Vanilyalı Latte" },
    description: {
      en: "Cold espresso and milk sweetened with real vanilla syrup.",
      ku: "ئێسپرێسۆ و شیری سارد شیرینکراو بە شەربەتی ڤانیلای ڕەسەن.",
      tr: "Gerçek vanilya şurubuyla tatlandırılmış soğuk espresso ve süt.",
    },
  },
  {
    slug: "iced-white-mocha",
    categoryId: "iced-coffee",
    price: 6000,
    badges: ["new"],
    name: { en: "Iced White Mocha", ku: "مۆکای سپی سارد", tr: "Buzlu Beyaz Mokka" },
    description: {
      en: "White chocolate and espresso chilled into a sweet, creamy iced drink.",
      ku: "چۆکلێتی سپی و ئێسپرێسۆ ساردکراوە بۆ خواردنەوەیەکی شیرین و کرێمی.",
      tr: "Beyaz çikolata ve espresso ile hazırlanan tatlı, kremamsı soğuk içecek.",
    },
  },
  {
    slug: "frappe",
    categoryId: "iced-coffee",
    price: 6500,
    name: { en: "Frappé", ku: "فراپێ", tr: "Frappe" },
    description: {
      en: "Blended espresso and ice whipped into a thick, frothy cooler.",
      ku: "ئێسپرێسۆ و پەڵەبەفر تێکەڵکراو بۆ خواردنەوەیەکی چڕ و کەفدار.",
      tr: "Espresso ve buzun çırpılmasıyla oluşan koyu, köpüklü bir serinletici.",
    },
  },
  {
    slug: "iced-hazelnut-latte",
    categoryId: "iced-coffee",
    price: 5500,
    name: { en: "Iced Hazelnut Latte", ku: "لاتێی فندقی سارد", tr: "Buzlu Fındıklı Latte" },
    description: {
      en: "Cold espresso and milk rounded out with toasted hazelnut syrup.",
      ku: "ئێسپرێسۆ و شیری سارد تەواوکراو بە شەربەتی فندقی برژاو.",
      tr: "Kavrulmuş fındık şurubuyla tamamlanan soğuk espresso ve süt.",
    },
  },
];
