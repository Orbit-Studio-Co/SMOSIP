import type { MenuItem } from "@/types/menu";

export const desserts: MenuItem[] = [
  {
    slug: "ice-cream",
    categoryId: "desserts",
    price: 4000,
    name: { en: "Ice Cream", ku: "بەستەڵەک", tr: "Dondurma" },
    description: {
      en: "Two scoops of your choice, creamy and made fresh in-house.",
      ku: "دوو پارووی دڵخوازت، کرێمی و تازە دروستکراو لە ناوخۆمان.",
      tr: "İki top seçtiğiniz lezzette, ev yapımı kremamsı dondurma.",
    },
  },
  {
    slug: "belgian-waffles",
    categoryId: "desserts",
    price: 6000,
    badges: ["popular"],
    name: { en: "Belgian Waffles", ku: "وافڵی بەلجیکی", tr: "Belçika Waffle" },
    description: {
      en: "Crisp-edged waffles with whipped cream and maple syrup.",
      ku: "وافڵێکی لبەکراوە بە کرێمی لێدراو و شەربەتی ماپڵ.",
      tr: "Çırpılmış krema ve akçaağaç şurubuyla servis edilen çıtır waffle.",
    },
  },
  {
    slug: "berry-pancakes",
    categoryId: "desserts",
    price: 6500,
    name: { en: "Berry Pancakes", ku: "پانکەیکی بێری", tr: "Meyveli Pankek" },
    description: {
      en: "Fluffy pancakes topped with mixed berries and cream.",
      ku: "پانکەیکێکی سووک ڕووپۆشکراو بە بێری تێکەڵ و کرێم.",
      tr: "Karışık kırmızı meyveler ve krema ile süslenmiş kabarık pankek.",
    },
  },
  {
    slug: "brownie-ice-cream",
    categoryId: "desserts",
    price: 6500,
    badges: ["popular"],
    name: { en: "Brownie with Ice Cream", ku: "بڕاونی لەگەڵ بەستەڵەک", tr: "Dondurmalı Brownie" },
    description: {
      en: "Warm fudgy brownie topped with a scoop of vanilla ice cream.",
      ku: "بڕاونیەکی گەرم و نەرم ڕووپۆشکراو بە پارووێک بەستەڵەکی ڤانیلا.",
      tr: "Sıcak, kıvamlı brownie üzerine bir top vanilyalı dondurma.",
    },
  },
  {
    slug: "cookie-skillet",
    categoryId: "desserts",
    price: 6500,
    badges: ["new"],
    name: { en: "Cookie Skillet", ku: "کووکی تاوە", tr: "Tavada Kurabiye" },
    description: {
      en: "A warm skillet cookie topped with melting ice cream.",
      ku: "کووکییەکی گەرمی تاوە ڕووپۆشکراو بە بەستەڵەکی تواوە.",
      tr: "Üzeri eriyen dondurmayla kaplı, sıcak tavada kurabiye.",
    },
  },
  {
    slug: "fruit-tart",
    categoryId: "desserts",
    price: 5500,
    name: { en: "Fruit Tart", ku: "تارتی میوە", tr: "Meyveli Tart" },
    description: {
      en: "Buttery tart shell filled with custard and fresh seasonal fruit.",
      ku: "توێکڵێکی تارتی کەرەیی پڕکراو بە کرێم و میوەی وەرزی تازە.",
      tr: "Krema ve taze mevsim meyveleriyle dolu tereyağlı tart kabuğu.",
    },
  },
  {
    slug: "creme-brulee",
    categoryId: "desserts",
    price: 6000,
    name: { en: "Crème Brûlée", ku: "کرێم برولێ", tr: "Karamelize Krema" },
    description: {
      en: "Silky vanilla custard with a crackling caramelized sugar top.",
      ku: "کرێمی ڤانیلای مەخمەڵین بە ڕووکەشێکی شەکری کارامێلکراو و شەقاو.",
      tr: "Çıtır karamelize şeker kabuklu, ipeksi vanilyalı krema.",
    },
  },
  {
    slug: "chocolate-lava-cake",
    categoryId: "desserts",
    price: 6500,
    badges: ["popular"],
    name: { en: "Chocolate Lava Cake", ku: "کێکی لاڤای چۆکلێت", tr: "Lav Kek" },
    description: {
      en: "A warm chocolate cake with a molten center, served with ice cream.",
      ku: "کێکێکی گەرمی چۆکلێت بە ناوەوەیەکی تواوە، لەگەڵ بەستەڵەک خراوەتەوە.",
      tr: "Sıvı merkezli sıcak çikolatalı kek, dondurma ile servis edilir.",
    },
  },
  {
    slug: "panna-cotta",
    categoryId: "desserts",
    price: 5500,
    name: { en: "Panna Cotta", ku: "پانا کۆتا", tr: "Panna Cotta" },
    description: {
      en: "Silky vanilla cream set soft, topped with berry compote.",
      ku: "کرێمێکی ڤانیلای نەرم و مەخمەڵین، ڕووپۆشکراو بە کۆمپۆتی بێری.",
      tr: "Yumuşak vanilyalı krema, üzerinde meyve kompostosu ile.",
    },
  },
  {
    slug: "baklava",
    categoryId: "desserts",
    price: 5000,
    badges: ["popular"],
    name: { en: "Baklava", ku: "بەقلاوا", tr: "Baklava" },
    description: {
      en: "Layers of crisp filo, chopped pistachio, and sweet syrup.",
      ku: "چینی فیلۆی تڕسکە، فستقی وردکراو و شەربەتی شیرین.",
      tr: "Çıtır yufka katmanları, kıyılmış Antep fıstığı ve tatlı şerbet.",
    },
  },
  {
    slug: "kunafa",
    categoryId: "desserts",
    price: 6000,
    badges: ["popular"],
    name: { en: "Kunafa", ku: "کنافە", tr: "Künefe" },
    description: {
      en: "Crisp shredded pastry over sweet cheese, soaked in syrup.",
      ku: "هەویری کوتراوی تڕسکە بەسەر پەنیری شیریندا، تێرکراو بە شەربەت.",
      tr: "Şerbete batırılmış, tatlı peynirli çıtır kadayıf.",
    },
  },
  {
    slug: "churros",
    categoryId: "desserts",
    price: 5000,
    badges: ["new"],
    name: { en: "Churros", ku: "چوڕۆس", tr: "Churros" },
    description: {
      en: "Cinnamon-sugar dusted churros served with chocolate dip.",
      ku: "چوڕۆسی پرتووکراو بە شەکری دارچین، لەگەڵ دیپی چۆکلێت خراوەتەوە.",
      tr: "Tarçınlı şeker serpilmiş churros, çikolata sos ile.",
    },
  },
];
