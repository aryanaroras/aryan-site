import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillsGrid from "@/components/SkillsGrid";
import Projects from "@/components/Projects";
import CraftedDreams from "@/components/CraftedDreams";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex-1">
      <a
        href="#main"
        className="btn btn-primary sr-only focus:not-sr-only focus:!fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative">
        <Hero />
        <SkillsGrid />
        <Projects />
        <CraftedDreams />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
