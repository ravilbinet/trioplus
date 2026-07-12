import type { Metadata } from "next";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Certificates from "@/components/sections/Certificates";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TRIOPLUSAUTOMATION — 18 years of electrical engineering and industrial automation. Mission, vision, values and milestones.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engineering discipline since 2008"
        description="Who we are, what we believe, and the milestones that shaped us."
      />
      <About />
      <WhyChooseUs />
      <Certificates />
    </>
  );
}
