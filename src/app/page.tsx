import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import Layers from "@/components/home/Layers";
import CommandCenter from "@/components/home/CommandCenter";
import Process from "@/components/home/Process";
import Careers from "@/components/home/Careers";
import CTA from "@/components/home/CTA";
import { Recognition } from "@/components/sections/Recognition";

export default function Home() {
  return (
    <>
        <Hero />
        <Marquee />
        <Stats />
        <Recognition />
        <Services />
        <Layers />
        <CommandCenter />
        <Process />
        <Careers />
        <CTA />
    </>
  );
}
