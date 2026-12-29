import Contact from './Contact';
import Education from './Education';
import Experience from './Experience';
import Hero from './Hero';
import Projects from './Projects';
import Stack from './Stack';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Experience />
      <Education />
      <Stack />
      <Contact />
    </>
  );
}
