import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import FAQ from "@/components/sections/FAQ";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a free quote from TRIOPLUSAUTOMATION. 24/7 emergency service, WhatsApp support and one-business-day engineer response.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk about your facility"
        description="Free quotations, engineer-to-engineer conversations, 24/7 emergency line."
      />
      <Contact />
      <FAQ />
    </>
  );
}
