import React, { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import WhatYouGet from "@/components/sections/WhatYouGet";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyTrustUs from "@/components/sections/WhyTrustUs";
// import SelectedWork from "@/components/sections/SelectedWork"; // HIDDEN until real client work exists.
import Packages from "@/components/sections/Packages";
import Guarantee from "@/components/sections/Guarantee";
import FoundingClient from "@/components/sections/FoundingClient";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  useEffect(() => { document.title = "Ugly Duckling Growth — From Hidden Gem to Local Favourite"; }, []);
  return (
    <main data-testid="home-page">
      <Hero />
      <Problem />
      <WhatYouGet />
      <HowItWorks />
      <WhyTrustUs />
      {/* <SelectedWork items={[]} />  // ← turn on once real client work exists */}
      <Packages />
      <Guarantee />
      <FoundingClient />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
