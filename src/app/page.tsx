import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Activities from "@/components/Activities";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Experience />
      <Certifications />
      <Projects />
      <Activities />
      <Contact />
    </main>
  );
}
