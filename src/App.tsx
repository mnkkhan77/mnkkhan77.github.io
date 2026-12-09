import About from "./components/About";
import Contact from "./components/Contact";
import SEO from "./components/SEO";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import { useTheme } from "./hooks/useTheme";

function App() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "dark" : ""
      }`}
    >
      <SEO />
      <div className="bg-transparent">
        <Navigation darkMode={darkMode} toggleTheme={toggleTheme} />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Testimonials />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
