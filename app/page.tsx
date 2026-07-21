import { Hero } from "@/components/home/hero";
import { MenuPreview } from "@/components/home/menu-preview";
import { AboutSection } from "@/components/home/about-section";
import { MasonryGallery } from "@/components/home/masonry-gallery";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { ContactSection } from "@/components/home/contact-section";

export default function Home() {
  return (
    <>
      <Hero />
      <MenuPreview />
      <AboutSection />
      <MasonryGallery />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
