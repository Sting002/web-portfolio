import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/sections/Home';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Services from './components/sections/Services';
import Qualification from './components/sections/Qualification';
import Portfolio from './components/sections/Portfolio';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';
import useReveal from './hooks/useReveal';
import { ArrowDownRight } from 'lucide-react';

export default function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Home />
        <About />
        <Skills />
        <Services />
        <Qualification />
        <Portfolio />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <a className="back-top" href="#home" aria-label="Back to top">
        <ArrowDownRight size={18} />
      </a>
    </>
  );
}
