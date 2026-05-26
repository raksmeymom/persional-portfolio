import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Portfolio } from "@/components/portfolio";
import { Methodology } from "@/components/methodology";
import { Gallery } from "@/components/project";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <>
      <Navigation />
      <main className="bg-background text-foreground transition-colors duration-300">
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Methodology />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
