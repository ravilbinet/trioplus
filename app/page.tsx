import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Projects from "@/components/sections/Projects";
import Industries from "@/components/sections/Industries";
import Process from "@/components/sections/Process";
import Certificates from "@/components/sections/Certificates";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services limit={8} />
      <About />
      <WhyChooseUs />
      <Projects />
      <Industries />
      <Process />
      <Certificates />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
