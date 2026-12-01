import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Collections from "@/components/Collections";
import Bespoke from "@/components/Bespoke";
import Philosophy from "@/components/Philosophy";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutSection />
          <Bespoke />
    <Collections />
    <Philosophy />
<Footer/>
    </main>
  );
}