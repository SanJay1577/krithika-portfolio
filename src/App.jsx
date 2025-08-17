import React, { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Projects from "./Pages/Projects.jsx";
import Skills from "./Pages/Skills.jsx";

export default function App() {
  // Example useEffect to prove hydration works
  useEffect(() => {
    // You can add analytics or small client-side enhancements here
    console.log("Hydrated!");
  }, []);

  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Skills />
      <Footer />
    </>
  );
}
