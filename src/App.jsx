import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MeshBackground from "./components/MeshBackground";
import CursorGlow from "./components/CursorGlow";
import Hero from "./sections/Hero";
import QuickStats from "./sections/QuickStats";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Research from "./sections/Research";
import Certifications from "./sections/Certifications";
import CodingProfiles from "./sections/CodingProfiles";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <MeshBackground />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <QuickStats />
        <Projects />
        <Skills />
        <Education />
        
        <Research />
        <Certifications />
        <CodingProfiles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
