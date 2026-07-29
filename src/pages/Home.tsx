import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Pillars from "../components/Pillars";
import Differentials from "../components/Differentials";
import Mission from "../components/Mission";
import FinalCta from "../components/FinalCta";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main>
        <Hero />
        <Pillars />
        <Differentials />
        <Mission />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
