import type { Metadata } from "next";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import PageHeader from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Industrial electrical installations, electrical panels, PLC & SCADA, motor control centers, smart buildings, solar and EV charging.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything electrical. Everything automated."
        description="Sixteen specialized services covering power, control and energy — from design to lifetime maintenance."
      />
      <Services />
      <Process />
      <FAQ />
    </>
  );
}
