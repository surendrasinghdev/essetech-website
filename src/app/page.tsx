import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import Layers from "@/components/home/Layers";
import CommandCenter from "@/components/home/CommandCenter";
import Process from "@/components/home/Process";
import Careers from "@/components/home/Careers";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Layers />
        <CommandCenter />
        <Process />
        <Careers />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
