import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import {
  About,
  Achievements,
  Contact,
  Education,
  Experience,
  Footer,
  Interests,
  Skills,
  Vision,
} from "./components/sections";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Achievements />
        <Experience />
        <Skills />
        <Interests />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
