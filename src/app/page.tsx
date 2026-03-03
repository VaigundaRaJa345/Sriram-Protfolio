import Background from "@/components/Background";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Background />
      <div className="relative z-0">
        <Hero />
        <About />
        <Gallery />
        <Experience />
        <Footer />
      </div>
    </main>
  );
}
