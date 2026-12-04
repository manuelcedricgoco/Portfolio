import { About } from '@/sections/About';
import { Achievements } from '@/sections/Achievements';
import { Contact } from '@/sections/Contact';
import { GithubSection } from '@/sections/GithubSection';
import { Hero } from '@/sections/Hero';
import { Journey } from '@/sections/Journey';
import { Projects } from '@/sections/Projects';
import { Services } from '@/sections/Services';
import { Skills } from '@/sections/Skills';

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Journey />
      <Achievements />
      <Services />
      <GithubSection />
      <Contact />
    </>
  );
}
