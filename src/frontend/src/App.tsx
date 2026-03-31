import { useState } from "react";
import Calculator from "./components/Calculator";
import Footer from "./components/Footer";
import GreenChallenges from "./components/GreenChallenges";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import OffsetMarketplace from "./components/OffsetMarketplace";

export default function App() {
  const [totalCO2Monthly, setTotalCO2Monthly] = useState<number>(0);

  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <HowItWorks />
      <Calculator onCO2Change={setTotalCO2Monthly} />
      <OffsetMarketplace totalCO2Monthly={totalCO2Monthly} />
      <GreenChallenges />
      <Footer />
    </div>
  );
}
