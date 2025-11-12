import { HeroSection } from "@/components/sections/hero-section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { IndustriesSection } from "@/components/sections/industries-section";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { TimelineSection } from "@/components/sections/timeline-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CareersSection } from "@/components/sections/careers-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CampaignCTA } from "@/components/sections/campaign-cta";

const HomePage = () => (
  <>
    <HeroSection />
    <CampaignCTA />
    <FeatureGrid />
    <IndustriesSection />
    <CaseStudiesSection />
    <TimelineSection />
    <PricingSection />
    <TestimonialsSection />
    <CareersSection />
    <ContactSection />
  </>
);

export default HomePage;
