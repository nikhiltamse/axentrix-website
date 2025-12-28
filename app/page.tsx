import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { Portfolio } from '@/components/sections/Portfolio';
import { ClientCarousel } from '@/components/sections/ClientCarousel';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <ClientCarousel />
      <About />
      <Services />
      <Portfolio />
      <Contact />
    </>
  );
}
