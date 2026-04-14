import Hero from "./sections/hero/hero";
import Gallery from "./sections/works/works";
import HowItWorks from "./sections/services/services";
import Specs from "./sections/process/page";
import Testimonials from "./sections/clients/client";
import FAQ from "./sections/faq/faq";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <Gallery />
      <Specs />
      <Testimonials />
      <FAQ />
    </main>
  );
}
