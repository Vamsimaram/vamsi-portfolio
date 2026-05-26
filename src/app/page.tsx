import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Timeline } from "@/components/sections/Timeline";
import { Projects } from "@/components/sections/Projects";
import { SystemMap } from "@/components/sections/SystemMap";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <main className="relative bg-white">
        <Hero />
        <Timeline />
        <Projects />
        <SystemMap />
        <Education />
        <Contact />
      </main>
    </>
  );
}
