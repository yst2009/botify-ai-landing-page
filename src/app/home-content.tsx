import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Hero } from "./components/home/Hero";
import { Definition } from "./components/home/Definition";
import { Features } from "./components/home/Features";
import { HowItWorks } from "./components/home/HowItWorks";
import { Benchmark } from "./components/home/Benchmark";
import { Comparison } from "./components/home/Comparison";
import { PricingSection } from "./components/PricingSection";
import { Faq } from "./components/home/Faq";
import { CtaBanner } from "./components/home/CtaBanner";

export function HomeContent() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Definition />
        <Features />
        <HowItWorks />
        <Benchmark />
        <Comparison />
        <PricingSection />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
