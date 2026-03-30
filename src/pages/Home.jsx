import React from "react";
import HeroBanner from "@/components/home/HeroBanner";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CTABanner from "@/components/home/CTABanner";

export default function Home() {
  return (
    <div>
      <HeroBanner />
      <ServicesPreview />
      <WhyChooseUs />
      <CTABanner />
    </div>
  );
}