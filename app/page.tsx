import Background from "@/components/Background";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ScrollUI from "@/components/ScrollUI";
import {
  About,
  Contact,
  Education,
  Experience,
  Hero,
  Interests,
  Marquee,
  Venture,
  Vision,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <ScrollUI />
      <Background />
      <Nav />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Experience />
        <Venture />
        <Interests />
        <Vision />
        <Contact />
      </main>

      <Footer />
      <Reveal />
    </>
  );
}
