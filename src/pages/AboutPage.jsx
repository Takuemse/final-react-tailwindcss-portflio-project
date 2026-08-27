import About from "../sections/About";
import AboutHero from "../sections/AboutHero";
import Philosophy from "../sections/Philosophy";
import Timeline from "../sections/Timeline";
import Certificates from "../sections/Certificates";

const AboutPage = () => {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] pt-24 transition-colors duration-300">
      <AboutHero/>
      <About />

      <Philosophy />
      <Timeline />
      <Certificates />
    </main>
  );
};

export default AboutPage;