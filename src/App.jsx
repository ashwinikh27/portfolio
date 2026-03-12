import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">

      {/* Background Glows */}
      <div className="pointer-events-none absolute top-0 left-0 w-[700px] h-[700px] bg-blue-500/20 blur-[200px]"></div>
      <div className="pointer-events-none absolute top-[40%] right-0 w-[700px] h-[700px] bg-purple-500/20 blur-[200px]"></div>
      <div className="pointer-events-none absolute top-[70%] left-[30%] w-[600px] h-[600px] bg-indigo-500/10 blur-[180px]"></div>

      <Navbar />

      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      <Footer />

    </div>
  );
}

export default App;