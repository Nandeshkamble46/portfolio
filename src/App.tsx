import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About"
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Background from "./components/Background";
import ParticlesBackground from "./components/ParticlesBackground";

export default function App() {
  return (
    <div className="text-white min-h-screen bg-linear-to-br from-indigo-900 via-purple-900 to-black" bg-white dark:bg-black text-black dark:text-white p-10>


      < ParticlesBackground />
      <Background />
      <Navbar />
      <Hero />
      <About/>
      <Skills />
      <Projects />
      <Contact />
    </div >
  );
}