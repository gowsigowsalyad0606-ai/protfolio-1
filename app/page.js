import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative flex flex-col w-full min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      
      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-secondary/50">
        <div className="container mx-auto px-6 text-center text-foreground/40 text-sm">
          <p>© {new Date().getFullYear()} Gowsalya D. Built with Passion in Chennai.</p>
        </div>
      </footer>
    </main>
  );
}
