import { BrowserRouter as Router } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Drawings from "./pages/Drawings";
import Contact from "./pages/Contact";

// custom toast

function App() {
  return (
    <Router>
      <Header />
      <main className="scroll-smooth relative">
        <Home />
        <About />
        <Projects />
        <Skills />
        <Drawings />
        <Contact />

        
      </main>
      <Footer />
    </Router>
  );
}

export default App;
