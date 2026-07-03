import Cursor from "@/components/Cursor";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Quote from "@/components/Quote";
import Certificates from "@/components/Certificates";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ThemeController from "@/components/ThemeController";

export default function Home() {
  return (
    <>
      <Cursor />
      <ScrollReveal />
      <ThemeController />
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Quote />
        <Certificates />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
