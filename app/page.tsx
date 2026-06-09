import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Features from "@/components/Features";
import SurveyCTA from "@/components/SurveyCTA";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problems />
      <Features />
      <FAQ />
      <SurveyCTA />
    </main>
  );
}
