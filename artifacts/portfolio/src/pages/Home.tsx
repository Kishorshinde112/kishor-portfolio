import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import Capabilities from "@/sections/Capabilities";
import Experience from "@/sections/Experience";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground selection:bg-primary/30 selection:text-foreground">
      <Nav />
      <main className="flex-1 flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Capabilities />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}