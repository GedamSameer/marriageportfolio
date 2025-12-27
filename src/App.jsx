import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import MyPhysicalAttributes from "./components/MyPhysicalAttributes";
import PartnerExpectations from "./components/PartnerExpectations";
import Values from "./components/Values";
import MarriageExpectations from "./components/MarriageExpectations";
import FamilyBackground from "./components/FamilyBackground";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans text-gray-800 bg-gray-50">
      <Header />
      <Hero />
      <About />
      <MyPhysicalAttributes />
      <PartnerExpectations />
      <Values />
      <MarriageExpectations />
      <FamilyBackground />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
