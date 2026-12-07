import { useState } from "react";
import "./index.css";
import LoadingScreen from "./components/LoadingScreen";
import NavBar from "./components/NavBar";
import MobileMenu from "./components/MobileMenu";
import Home from "./components/sections/Home";
import About from "./components/sections/About";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Background from "./components/ui/Background";
import ScrollProgress from "./components/ui/ScrollProgress";

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, SetMenuOpen] = useState(false);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}

      <Background />
      <ScrollProgress />

      <div
        className={`relative z-10 min-h-screen transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        } text-gray-100`}
      >
        <NavBar menuOpen={menuOpen} SetMenuOpen={SetMenuOpen} />
        <MobileMenu menuOpen={menuOpen} SetMenuOpen={SetMenuOpen} />
        <Home />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </>
  );
}

export default App;