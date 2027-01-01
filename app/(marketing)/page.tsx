
import Hero from "./_components/Hero";
import Presets from "./_components/Presets";
import Compare from "./_components/Compare";
import Pricing from "./_components/Pricing";
import Testimonial from "./_components/Testimonial";
import Faq from "./_components/Faq";
import Cta from "./_components/Cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Presets />
      <Compare />
      <Pricing />


      <Testimonial />
      <Faq />
      <Cta />
    </main>
  );
}