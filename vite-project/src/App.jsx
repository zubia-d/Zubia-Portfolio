import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Interests from "./components/Education";
import "./App.css";

function App()  {
  return (
    <div className="min-h-screen bg-gray-900 ">
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Interests />
      <Contact />
      <Footer />
    </>
    </div>
  );
}

export default App;
