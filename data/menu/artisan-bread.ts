import type { MenuItem } from "@/types/menu";

export const artisanBread: MenuItem[] = [
  {
    slug: "sourdough",
    categoryId: "artisan-bread",
    price: 4000,
    badges: ["popular"],
    name: { en: "Sourdough", ku: "نانی ترشک", tr: "Ekşi Mayalı Ekmek" },
    description: {
      en: "Naturally leavened sourdough with a crisp crust and open crumb.",
      ku: "نانێکی ترشکی سروشتی بە توێکڵێکی ترسکە و ناوەوەیەکی کونکون.",
      tr: "Doğal mayalı, çıtır kabuklu ve gözenekli ekşi mayalı ekmek.",
    },
  },
  {
    slug: "baguette",
    categoryId: "artisan-bread",
    price: 3000,
    name: { en: "Baguette", ku: "باگێت", tr: "Baget" },
    description: {
      en: "A classic French baguette, crackling crust and soft center.",
      ku: "باگێتێکی کلاسیکی فەرەنسی، توێکڵێکی شەقاو و ناوەوەیەکی نەرم.",
      tr: "Çıtır kabuklu, içi yumuşak klasik Fransız bagetı.",
    },
  },
  {
    slug: "whole-wheat",
    categoryId: "artisan-bread",
    price: 3200,
    name: { en: "Whole Wheat", ku: "نانی گەنمی تەواو", tr: "Tam Buğday Ekmeği" },
    description: {
      en: "A hearty loaf milled from whole wheat, dense and nutty.",
      ku: "نانێکی بەهێز لە گەنمی تەواو، چڕ و بۆنی گوێز.",
      tr: "Tam buğdaydan yapılan, yoğun ve fındıksı lezzette bir somun.",
    },
  },
  {
    slug: "multigrain",
    categoryId: "artisan-bread",
    price: 3500,
    name: { en: "Multigrain", ku: "نانی فرە دانەوێڵە", tr: "Çok Tahıllı Ekmek" },
    description: {
      en: "A wholesome loaf packed with seeds and mixed grains.",
      ku: "نانێکی تەندروست پڕ لە تۆو و دانەوێڵەی تێکەڵ.",
      tr: "Tohumlar ve karışık tahıllarla dolu, besleyici bir somun.",
    },
  },
  {
    slug: "rye-bread",
    categoryId: "artisan-bread",
    price: 3500,
    name: { en: "Rye Bread", ku: "نانی چاودار", tr: "Çavdar Ekmeği" },
    description: {
      en: "Dense, earthy rye loaf with a deep, slightly tangy flavor.",
      ku: "نانێکی چاودارە چڕ و زەوی، بە تامێکی قووڵ و کەمێک تووڕش.",
      tr: "Toprağımsı, hafif ekşimsi lezzete sahip yoğun çavdar ekmeği.",
    },
  },
  {
    slug: "olive-bread",
    categoryId: "artisan-bread",
    price: 4000,
    name: { en: "Olive Bread", ku: "نانی زەیتوون", tr: "Zeytinli Ekmek" },
    description: {
      en: "Rustic loaf studded with whole Kalamata olives.",
      ku: "نانێکی گوندی پڕ لە زەیتوونی کالاماتای تەواو.",
      tr: "Bütün Kalamata zeytinleriyle dolu, köy usulü ekmek.",
    },
  },
  {
    slug: "focaccia",
    categoryId: "artisan-bread",
    price: 4500,
    badges: ["popular"],
    name: { en: "Focaccia", ku: "فۆکاچا", tr: "Focaccia" },
    description: {
      en: "Olive-oil rich focaccia topped with herbs and sea salt.",
      ku: "فۆکاچایەکی دەوڵەمەند بە زەیتی زەیتوون، ڕووپۆشکراو بە گیا و خوێی دەریا.",
      tr: "Zeytinyağı bol, üzeri otlar ve deniz tuzuyla süslenmiş focaccia.",
    },
  },
  {
    slug: "ciabatta",
    categoryId: "artisan-bread",
    price: 3500,
    name: { en: "Ciabatta", ku: "چیاباتا", tr: "Ciabatta" },
    description: {
      en: "Airy Italian bread with a crisp crust and open texture.",
      ku: "نانێکی ئیتاڵی سووک بە توێکڵێکی ترسکە و ناوەوەیەکی کراوە.",
      tr: "Çıtır kabuklu, gözenekli hafif İtalyan ekmeği.",
    },
  },
  {
    slug: "sesame-bread",
    categoryId: "artisan-bread",
    price: 3200,
    name: { en: "Sesame Bread", ku: "نانی کونجی", tr: "Susamlı Ekmek" },
    description: {
      en: "Soft loaf generously coated in toasted sesame seeds.",
      ku: "نانێکی نەرم بەگوونی پۆشراو بە تۆوی کونجی برژاو.",
      tr: "Kavrulmuş susamla bolca kaplanmış yumuşak ekmek.",
    },
  },
  {
    slug: "walnut-bread",
    categoryId: "artisan-bread",
    price: 4500,
    badges: ["new"],
    name: { en: "Walnut Bread", ku: "نانی گوێز", tr: "Cevizli Ekmek" },
    description: {
      en: "A dense, hearty loaf studded with whole walnut halves.",
      ku: "نانێکی چڕ و بەهێز پڕ لە نیوەی گوێزی تەواو.",
      tr: "Bütün ceviz yarımlarıyla dolu, yoğun ve doyurucu bir somun.",
    },
  },
];
