"use client";

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import { TrustBar } from "@/components/common/TrustBar";
import Work from "./components/Work";
import Services from "./components/Services";
import { ProcessSteps } from "@/components/common/ProcessSteps";
import { ProjectEstimator } from "@/components/common/ProjectEstimator";
import About from "./components/About";
import { FaqSection } from "@/components/common/FaqSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MobileDock from "@/components/common/MobileDock";
import { BackgroundMatrix } from "@/components/ui/BackgroundMatrix";

export default function Home() {
  const [prefilledContact, setPrefilledContact] = useState(null);

  const handleSelectEstimate = (estimateData) => {
    setPrefilledContact(estimateData);
  };

  const handleSelectService = (serviceTitle) => {
    setPrefilledContact({
      type: serviceTitle,
      message: `Bonjour Jean-Claude, je souhaite échanger sur une prestation : ${serviceTitle}. Pouvons-nous planifier un cadrage ?`,
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-amber-500 selection:text-stone-950">
      {/* Refined Executive Ambient Background */}
      <BackgroundMatrix />

      {/* Top Floating Navbar (Desktop) */}
      <Navbar />

      {/* Main Conversion Journey */}
      <main className="flex-1 pb-20 lg:pb-0">
        {/* 1. Hero with Executive Profile Card & Direct Action */}
        <Header />

        {/* 2. Key Metrics & Reassurance Bar */}
        <TrustBar />

        {/* 3. Portfolio & Case Studies */}
        <Work />

        {/* 4. Complete Services with Deliverables */}
        <Services onSelectService={handleSelectService} />

        {/* 5. 4-Step Collaboration Methodology */}
        <ProcessSteps />

        {/* 6. Signature 3-Click Project Estimator */}
        <ProjectEstimator onSelectEstimate={handleSelectEstimate} />

        {/* 7. About Me & Technical Specializations */}
        <About />

        {/* 8. FAQ Addressing Client Objections */}
        <FaqSection />

        {/* 9. Contact Hub (WhatsApp, 1-Click Email, Web3Forms) */}
        <Contact prefilledData={prefilledContact} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Bottom Floating Navigation Dock (Mobile Touch) */}
      <MobileDock />
    </div>
  );
}
