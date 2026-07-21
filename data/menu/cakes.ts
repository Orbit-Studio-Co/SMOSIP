import type { MenuItem } from "@/types/menu";

export const cakes: MenuItem[] = [
  {
    slug: "san-sebastian-cheesecake",
    categoryId: "cakes",
    price: 6500,
    badges: ["popular"],
    name: {
      en: "San Sebastian Cheesecake",
      ku: "چیزکەیکی سان سباستیان",
      tr: "San Sebastian Cheesecake",
    },
    description: {
      en: "A burnt Basque-style cheesecake, creamy inside with a caramelized top.",
      ku: "چیزکەیکێکی باسکی سووتاو، لە ناوەوە کرێمی و سەرەوەی کارامێلکراو.",
      tr: "İçi kremamsı, üzeri karamelize olmuş Bask usulü yanık cheesecake.",
    },
  },
  {
    slug: "lotus-cheesecake",
    categoryId: "cakes",
    price: 6500,
    badges: ["popular"],
    name: { en: "Lotus Cheesecake", ku: "چیزکەیکی لۆتەس", tr: "Lotus Cheesecake" },
    description: {
      en: "Silky cheesecake layered with caramelized Lotus biscuit.",
      ku: "چیزکەیکێکی مەخمەڵین بە چینی بسکویتی لۆتەسی کارامێلکراو.",
      tr: "Karamelize Lotus bisküvisi katmanlı ipeksi bir cheesecake.",
    },
  },
  {
    slug: "chocolate-cake",
    categoryId: "cakes",
    price: 5500,
    name: { en: "Chocolate Cake", ku: "کێکی چۆکلێت", tr: "Çikolatalı Pasta" },
    description: {
      en: "Rich layered chocolate sponge with a deep cocoa ganache.",
      ku: "کێکێکی چۆکلێتی چینچین و دەوڵەمەند لەگەڵ گاناشی قووڵی کاکاو.",
      tr: "Yoğun kakao ganajlı, katmanlı zengin çikolatalı pasta.",
    },
  },
  {
    slug: "red-velvet-cake",
    categoryId: "cakes",
    price: 6000,
    name: { en: "Red Velvet", ku: "ڕێد ڤێلڤیت", tr: "Red Velvet" },
    description: {
      en: "Velvety cocoa sponge with tangy cream cheese frosting.",
      ku: "کێکێکی کاکاوی مەخمەڵین لەگەڵ پۆشاکێکی کرێمی چیزی تووڕش.",
      tr: "Ekşimsi krem peynirli kaplamayla kadifemsi kakaolu pasta.",
    },
  },
  {
    slug: "tiramisu",
    categoryId: "cakes",
    price: 6500,
    badges: ["popular"],
    name: { en: "Tiramisu", ku: "تیرامیسو", tr: "Tiramisu" },
    description: {
      en: "Espresso-soaked ladyfingers layered with mascarpone cream.",
      ku: "بسکویتی تێرکراو بە ئێسپرێسۆ، چینکراو لەگەڵ کرێمی ماسکارپۆنی.",
      tr: "Espressoya batırılmış kedidili bisküvi ve mascarpone kreması.",
    },
  },
  {
    slug: "carrot-cake",
    categoryId: "cakes",
    price: 5500,
    name: { en: "Carrot Cake", ku: "کێکی گەزەر", tr: "Havuçlu Kek" },
    description: {
      en: "Warm spiced carrot cake finished with cream cheese frosting.",
      ku: "کێکێکی گەزەری بۆنخۆش لەگەڵ پۆشاکێکی کرێمی چیز.",
      tr: "Baharatlı havuçlu kek, krem peynirli kaplamayla tamamlandı.",
    },
  },
  {
    slug: "honey-cake",
    categoryId: "cakes",
    price: 5000,
    name: { en: "Honey Cake", ku: "کێکی هەنگوین", tr: "Ballı Kek" },
    description: {
      en: "Delicate honey-soaked layers with a light sour cream frosting.",
      ku: "چینی نەرمی تێرکراو بە هەنگوین لەگەڵ پۆشاکێکی سووک لە کرێمی تووڕش.",
      tr: "Balla ıslatılmış ince katmanlar, hafif ekşi kremayla süslendi.",
    },
  },
  {
    slug: "pistachio-cake",
    categoryId: "cakes",
    price: 7000,
    badges: ["new"],
    name: { en: "Pistachio Cake", ku: "کێکی فستق", tr: "Fıstıklı Kek" },
    description: {
      en: "Ground pistachio sponge with a delicate pistachio cream.",
      ku: "کێکێکی فستقی هاڕاو لەگەڵ کرێمێکی نەرمی فستق.",
      tr: "Öğütülmüş Antep fıstığı ile hazırlanan ince fıstık kremalı kek.",
    },
  },
  {
    slug: "lemon-cake",
    categoryId: "cakes",
    price: 5000,
    name: { en: "Lemon Cake", ku: "کێکی لیمۆ", tr: "Limonlu Kek" },
    description: {
      en: "Bright citrus sponge with a tart lemon glaze.",
      ku: "کێکێکی ترشاوی ڕوون لەگەڵ پۆشاکێکی تووڕشی لیمۆ.",
      tr: "Ekşimsi limon sırlı, canlı narenciyeli kek.",
    },
  },
  {
    slug: "oreo-cake",
    categoryId: "cakes",
    price: 6000,
    name: { en: "Oreo Cake", ku: "کێکی ئۆریۆ", tr: "Oreo Kek" },
    description: {
      en: "Chocolate sponge layered with crushed Oreo and vanilla cream.",
      ku: "کێکێکی چۆکلێتی چینکراو لەگەڵ ئۆریۆی وردکراو و کرێمی ڤانیلا.",
      tr: "Ezilmiş Oreo ve vanilya kremasıyla katmanlanmış çikolatalı kek.",
    },
  },
  {
    slug: "nutella-cake",
    categoryId: "cakes",
    price: 6500,
    name: { en: "Nutella Cake", ku: "کێکی نۆتێلا", tr: "Nutella Kek" },
    description: {
      en: "Soft chocolate sponge filled with generous hazelnut spread.",
      ku: "کێکێکی چۆکلێتی نەرم پڕکراو بە پەستەی فندقی دەوڵەمەند.",
      tr: "Bol fındık kremalı, yumuşak çikolatalı kek.",
    },
  },
  {
    slug: "vanilla-bean-cake",
    categoryId: "cakes",
    price: 5000,
    name: { en: "Vanilla Bean Cake", ku: "کێکی ڤانیلا", tr: "Vanilyalı Kek" },
    description: {
      en: "A classic vanilla bean sponge with light buttercream.",
      ku: "کێکێکی کلاسیکی ڤانیلا لەگەڵ کرێمی کەرەی سووک.",
      tr: "Hafif tereyağlı kremalı, klasik vanilyalı kek.",
    },
  },
];
