import Journey from "./components/Journey.jsx";
import Command from "./components/Command.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Education from "./components/Education.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

// App.jsx is the top-level component that brings every section together,
// in the order they appear on the page.
export default function App() {
  return (
    <div className="bg-base min-h-screen relative">
      <Navbar />
      <Hero />
      <Journey />
      <Command />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </div>
  );
}
