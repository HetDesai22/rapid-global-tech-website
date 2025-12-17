import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Navbar from "./components/navbar";
import Hero from "./sections/home/Hero";
import WhyOffshore from "./sections/home/WhyOffshore";
import CoreValues from "./sections/home/CoreValue";
import Stats from "./sections/home/Stats";
import SmartOperations from "./sections/home/SmartOperations";
import QuantifiableImpact from "./sections/home/QuantifiableImpact";
import CostSavings from "./sections/home/CostSavings";
import ClientResults from "./sections/home/ClientResults";
import GlobalImpact from "./sections/home/GlobalImpact";
import FinalCTA from "./sections/home/FinalCTA";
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
