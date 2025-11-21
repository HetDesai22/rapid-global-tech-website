import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Navbar from "./components/navbar";
import Hero from "./sections/Hero";
import WhyOffshore from "./sections/WhyOffshore";
import CoreValues from "./sections/CoreValue";
import Stats from "./sections/Stats";
import SmartOperations from "./sections/SmartOperations";
import QuantifiableImpact from "./sections/QuantifiableImpact";
import CostSavings from "./sections/CostSavings";
import ClientResults from "./sections/ClientResults";
import GlobalImpact from "./sections/GlobalImpact";
import FinalCTA from "./sections/FinalCTA";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);
  return (
    <>
      <Navbar />
      <Hero />
      <WhyOffshore />
      <CoreValues />
      <Stats />
      <SmartOperations />
      <QuantifiableImpact />
      <CostSavings />
      <ClientResults />
      <GlobalImpact />
      <FinalCTA />
      <Footer />
    </>
  );
}

export default App;
