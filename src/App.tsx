import React, { useState } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { ClassesSection } from "./components/sections/ClassesSection";
import { StudioSection } from "./components/sections/StudioSection";
import { WhyChooseUsSection } from "./components/sections/WhyChooseUsSection";
import { DemoBookingSection } from "./components/sections/DemoBookingSection";
import { LocationSection } from "./components/sections/LocationSection";
import { FacultySection } from "./components/sections/FacultySection";
import { FloatingWhatsApp } from "./components/common/FloatingWhatsApp";
import { VisitingCardModal } from "./components/brand/VisitingCardModal";
import { DemoBookingModal } from "./components/common/DemoBookingModal";

export default function App() {
  const [visitingCardOpen, setVisitingCardOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedProgramForDemo, setSelectedProgramForDemo] = useState<string | undefined>(undefined);

  const handleOpenDemoModal = (programName?: string) => {
    setSelectedProgramForDemo(programName);
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141518] font-sans selection:bg-[#B39040]/25 selection:text-[#141518] flex flex-col relative antialiased">
      {/* Minimal Sticky Header */}
      <Navbar
        onOpenVisitingCard={() => setVisitingCardOpen(true)}
        onOpenDemoModal={handleOpenDemoModal}
      />

      <main className="flex-1">
        {/* 1. Hero: Minimal, beautiful, single visual focal point, Learn Music. Create. Perform. Grow. */}
        <HeroSection
          onOpenDemoModal={() => handleOpenDemoModal()}
          onOpenVisitingCard={() => setVisitingCardOpen(true)}
        />

        {/* 2. About: Academy ethos, 1-on-1 mentorship by Manoj Punj */}
        <AboutSection
          onOpenVisitingCard={() => setVisitingCardOpen(true)}
          onOpenDemoModal={() => handleOpenDemoModal()}
        />

        {/* 3. Classes: 5 Core Disciplines (Vocals, Guitar, Keyboard, Tabla, Cajon) */}
        <ClassesSection
          onSelectProgram={(programName) => handleOpenDemoModal(programName)}
        />

        {/* 4. Studio: Acoustically treated space, microphone tracking, live performance preparation */}
        <StudioSection
          onOpenDemoModal={() => handleOpenDemoModal()}
        />

        {/* 5. Why Music Prowess: 5 core pillars of musical growth */}
        <WhyChooseUsSection
          onOpenDemoModal={() => handleOpenDemoModal()}
        />

        {/* 6. Demo CTA: 1-on-1 complimentary trial session booking */}
        <DemoBookingSection
          onOpenVisitingCard={() => setVisitingCardOpen(true)}
        />

        {/* 7. Contact: Studio address at Prateek Wisteria, Sector 77, Noida, timings & directions */}
        <LocationSection
          onOpenVisitingCard={() => setVisitingCardOpen(true)}
        />

        {/* 8. Meet Our Faculty & Founder: Experienced educators and mentors */}
        <FacultySection
          onOpenDemoModal={handleOpenDemoModal}
        />
      </main>

      {/* Clean Minimal Footer */}
      <Footer
        onOpenVisitingCard={() => setVisitingCardOpen(true)}
        onOpenDemoModal={() => handleOpenDemoModal()}
      />

      {/* Discrete Fixed Floating WhatsApp */}
      <FloatingWhatsApp />

      {/* Visiting Card Viewer Modal */}
      <VisitingCardModal
        isOpen={visitingCardOpen}
        onClose={() => setVisitingCardOpen(false)}
      />

      {/* Interactive Demo Booking Modal */}
      <DemoBookingModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialCourse={selectedProgramForDemo}
      />
    </div>
  );
}
