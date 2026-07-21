import type { MenuItem } from "@/types/menu";

export const tea: MenuItem[] = [
  {
    slug: "english-breakfast",
    categoryId: "tea",
    price: 2800,
    name: { en: "English Breakfast", ku: "چای ئینگلیزی بەیانی", tr: "İngiliz Kahvaltı Çayı" },
    description: {
      en: "A robust, malty black tea blend, best enjoyed with a splash of milk.",
      ku: "تێکەڵەیەکی بەهێزی چای ڕەش، خۆشترین لەگەڵ کەمێک شیر.",
      tr: "Bir damla sütle en iyi eşleşen, güçlü ve maltımsı bir siyah çay.",
    },
  },
  {
    slug: "green-tea",
    categoryId: "tea",
    price: 2800,
    name: { en: "Green Tea", ku: "چای سەوز", tr: "Yeşil Çay" },
    description: {
      en: "Light, grassy, and delicately steamed for a clean finish.",
      ku: "سووک و گیایی، بە وردی چێشتراوە بۆ کۆتاییەکی پاک.",
      tr: "Hafif, otsu ve nazikçe demlenmiş, temiz bir bitişe sahip.",
    },
  },
  {
    slug: "earl-grey",
    categoryId: "tea",
    price: 2800,
    name: { en: "Earl Grey", ku: "ئێرڵ گرەی", tr: "Earl Grey" },
    description: {
      en: "Black tea scented with fragrant bergamot orange oil.",
      ku: "چای ڕەش بۆنخۆشکراو بە ڕۆنی بەرگەموتی خۆشبۆن.",
      tr: "Kokulu bergamot yağıyla aromalandırılmış siyah çay.",
    },
  },
  {
    slug: "chamomile",
    categoryId: "tea",
    price: 2800,
    name: { en: "Chamomile", ku: "بابونێج", tr: "Papatya Çayı" },
    description: {
      en: "A caffeine-free floral infusion, soft and calming.",
      ku: "دەمامکێکی گوڵداری بێ کافیین، نەرم و ئارامبەخش.",
      tr: "Kafeinsiz, çiçeksi ve sakinleştirici bir demleme.",
    },
  },
  {
    slug: "mint-tea",
    categoryId: "tea",
    price: 2500,
    name: { en: "Mint Tea", ku: "چای پونگ", tr: "Nane Çayı" },
    description: {
      en: "Fresh mint leaves steeped for a bright, cooling cup.",
      ku: "گەڵای پونگی تازە چێشتراوە بۆ فینجانێکی ساردوخۆش و ڕوون.",
      tr: "Taze nane yapraklarıyla demlenmiş, ferahlatıcı bir bardak.",
    },
  },
  {
    slug: "turkish-tea",
    categoryId: "tea",
    price: 2500,
    badges: ["popular"],
    name: { en: "Turkish Tea", ku: "چای تورکی", tr: "Türk Çayı" },
    description: {
      en: "Strong, garnet-red tea served the traditional way, in a tulip glass.",
      ku: "چایەکی بەهێز و سووری هەنارین، بە شێوازی نەریتی لە گیلاسێکی تیولیپدا خراوەتەوە.",
      tr: "Geleneksel ince belli bardakta servis edilen koyu, kırmızı bir çay.",
    },
  },
  {
    slug: "kurdish-tea",
    categoryId: "tea",
    price: 2500,
    badges: ["popular"],
    name: { en: "Kurdish Tea", ku: "چای کوردی", tr: "Kürt Çayı" },
    description: {
      en: "Slow-brewed strong black tea, a Duhok house favorite.",
      ku: "چای ڕەشی بەهێز و بە هێواشی چێشتراو، بەناوبانگترین لە دهۆک.",
      tr: "Yavaşça demlenmiş güçlü siyah çay, Duhok'un en sevileni.",
    },
  },
  {
    slug: "jasmine-tea",
    categoryId: "tea",
    price: 3000,
    badges: ["new"],
    name: { en: "Jasmine Tea", ku: "چای یاسەمین", tr: "Yasemin Çayı" },
    description: {
      en: "Green tea scented with jasmine blossoms for a fragrant sip.",
      ku: "چای سەوز بۆنخۆشکراو بە گوڵی یاسەمین بۆ تامێکی بۆنخۆش.",
      tr: "Yasemin çiçekleriyle kokulandırılmış yeşil çay.",
    },
  },
  {
    slug: "hibiscus-tea",
    categoryId: "tea",
    price: 3000,
    name: { en: "Hibiscus Tea", ku: "چای کەرکەدێ", tr: "Hibiskus Çayı" },
    description: {
      en: "A tart, ruby-red infusion rich in vitamin C.",
      ku: "دەمامکێکی تووڕشی سووری یاقووتی، دەوڵەمەند بە ڤیتامین سی.",
      tr: "Ekşimsi, yakut kırmızısı, C vitamini açısından zengin bir demleme.",
    },
  },
  {
    slug: "ginger-tea",
    categoryId: "tea",
    price: 3000,
    name: { en: "Ginger Tea", ku: "چای زەنجەفیل", tr: "Zencefil Çayı" },
    description: {
      en: "Warming fresh ginger steeped with a touch of honey.",
      ku: "زەنجەفیلی تازە بە گەرمی چێشتراوە لەگەڵ کەمێک هەنگوین.",
      tr: "Bir tutam balla demlenmiş, ısıtıcı taze zencefil.",
    },
  },
  {
    slug: "rosehip-tea",
    categoryId: "tea",
    price: 3200,
    name: { en: "Rosehip Tea", ku: "چای گوڵ", tr: "Kuşburnu Çayı" },
    description: {
      en: "A tangy, fruit-forward infusion with a deep amber color.",
      ku: "دەمامکێکی تووڕش و بەرهەمی میوە، بە ڕەنگێکی قووڵی کارەبایی.",
      tr: "Derin kehribar rengi, ekşimsi ve meyvemsi bir demleme.",
    },
  },
  {
    slug: "sage-tea",
    categoryId: "tea",
    price: 3200,
    name: { en: "Sage Tea", ku: "چای مێخەک", tr: "Adaçayı" },
    description: {
      en: "Aromatic wild sage leaves, a soothing regional classic.",
      ku: "گەڵای مێخەکی کێوی بۆنخۆش، کلاسیکێکی هەرێمی ئارامبەخش.",
      tr: "Aromatik yabani adaçayı yaprakları, huzur veren bölgesel bir klasik.",
    },
  },
];
