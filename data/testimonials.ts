import type { LocalizedText } from "@/types/i18n";

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  rating: number;
  quote: LocalizedText;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Aveen K.",
    initials: "AK",
    rating: 5,
    quote: {
      en: "The best coffee in Duhok. The Spanish latte is my daily must-have.",
      ku: "باشترین قاوە لە دهۆک. لاتێی ئیسپانی ڕۆژانە دڵخوازمە.",
      tr: "Duhok'un en iyi kahvesi. İspanyol latte olmazsa olmazım.",
    },
  },
  {
    id: "t2",
    name: "Rawa S.",
    initials: "RS",
    rating: 5,
    quote: {
      en: "Amazing croissants and a beautiful, calm atmosphere to work in.",
      ku: "کرواسانی نایاب و کەشێکی جوان و هێمن بۆ کارکردن.",
      tr: "Muhteşem kruvasanlar ve çalışmak için sakin, güzel bir ortam.",
    },
  },
  {
    id: "t3",
    name: "Deniz Y.",
    initials: "DY",
    rating: 5,
    quote: {
      en: "Premium quality and genuinely friendly staff. Our new favorite spot.",
      ku: "کوالیتی بەرز و کارمەندانی دڵسۆز. جێگای دڵخوازی نوێمان.",
      tr: "Premium kalite ve içtenlikle güler yüzlü personel. Yeni favori mekânımız.",
    },
  },
];
