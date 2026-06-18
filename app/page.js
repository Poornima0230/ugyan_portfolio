import About from "@/components/about/About";
import Capabilities from "@/components/capabilities/Capabilities";
import Contact from "@/components/contact/Contact";
import CTA from "@/components/cta/CTA";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/home/Hero";
import Navbar from "@/components/navbar/Navbar";
import Process from "@/components/process/Process";
import SelectedWork from "@/components/selectedWork/SelectedWork";
import Testimonials from "@/components/testimonials/Testimonials";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      {/* <hr className="line" /> */}
      <SelectedWork />
      <About />
      <Capabilities />
      <Process />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
