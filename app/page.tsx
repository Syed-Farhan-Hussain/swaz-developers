import { Suspense } from "react";
import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <Suspense fallback={null}>
        <FeaturedProjects />
      </Suspense>
      <ServicesOverview />
      <ContactSection />
    </>
  );
}
