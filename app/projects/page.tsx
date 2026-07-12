import type { Metadata } from "next";
import Projects from "@/components/sections/Projects";
import Industries from "@/components/sections/Industries";
import Testimonials from "@/components/sections/Testimonials";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Delivered projects across factories, hospitals, hotels, shopping centers, warehouses, offices and solar farms.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Delivered under load"
        description="A portfolio of facilities we power, automate and maintain."
      />
      <Projects />
      <Industries />
      <Testimonials />
    </>
  );
}
