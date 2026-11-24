import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import BreakBanner from "@/components/BreakBanner";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Stats />
        <About />
        <BreakBanner />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
