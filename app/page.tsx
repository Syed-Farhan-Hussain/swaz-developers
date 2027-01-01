import { Suspense } from "react";
import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Process } from "@/components/sections/Process";
import { CallToAction } from "@/components/sections/CallToAction";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <ServicesOverview />
      <Suspense fallback={null}>
        <FeaturedProjects />
      </Suspense>
      <WhyChooseUs />
      <Process />
      <CallToAction />
      <ContactSection />
    </>
  );
}
