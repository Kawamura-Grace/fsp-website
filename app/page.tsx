import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Why from "@/components/Why";
import Principal from "@/components/Principal";
import Results from "@/components/Results";
import Process from "@/components/Process";
import MediaSection from "@/components/MediaSection";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Why />
      <Principal />
      <Results />
      <Process />
      <MediaSection />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}
