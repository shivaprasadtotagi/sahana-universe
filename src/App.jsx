import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExperienceProvider, useExperience } from "./context/ExperienceContext.jsx";
import ThreeBackdrop from "./components/ThreeBackdrop.jsx";
import AmbientLayer, { CustomCursor } from "./components/AmbientLayer.jsx";
import CelebrationFX from "./components/CelebrationFX.jsx";
import { FloatingControls, SectionNav } from "./components/Navigation.jsx";
import CustomizeDrawer from "./components/CustomizeDrawer.jsx";
import OpeningScreen from "./components/OpeningScreen.jsx";
import CountdownSection from "./components/CountdownSection.jsx";
import ZoologistUniverse from "./components/ZoologistUniverse.jsx";
import ClassificationCard from "./components/ClassificationCard.jsx";
import PhdAppreciation from "./components/PhdAppreciation.jsx";
import ResearchLab from "./components/ResearchLab.jsx";
import MemoryGallery from "./components/MemoryGallery.jsx";
import WishCake from "./components/WishCake.jsx";
import BirthdayLetter from "./components/BirthdayLetter.jsx";
import Finale from "./components/Finale.jsx";

function ExperienceInner() {
  const { entered, reducedMotion } = useExperience();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [iris, setIris] = useState(false);

  useEffect(() => {
    if (!entered || reducedMotion) return;
    setIris(true);
    const id = setTimeout(() => setIris(false), 1500);
    return () => clearTimeout(id);
  }, [entered, reducedMotion]);

  return (
    <div className="relative min-h-screen text-ivory selection:bg-gold/30">
      <ThreeBackdrop />
      <AmbientLayer />
      <CustomCursor />
      <FloatingControls onOpenCustomize={() => setCustomizeOpen(true)} />

      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="prologue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(14px)" }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          >
            <OpeningScreen />
          </motion.div>
        ) : (
          <motion.main
            key="universe"
            initial={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <CountdownSection />
            <ZoologistUniverse />
            <ClassificationCard />
            <PhdAppreciation />
            <ResearchLab />
            <MemoryGallery />
            <WishCake />
            <BirthdayLetter />
            <Finale />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Cinematic golden iris bloom on entering */}
      <AnimatePresence>
        {iris && (
          <motion.div
            key="iris"
            initial={{ opacity: 0.9, clipPath: "circle(0% at 50% 50%)" }}
            animate={{ opacity: 0, clipPath: "circle(140% at 50% 50%)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] pointer-events-none"
            style={{
              background: "radial-gradient(circle at 50% 50%, rgba(255,248,225,0.9) 0%, rgba(231,201,136,0.55) 35%, rgba(10,58,45,0.25) 70%, transparent 100%)",
            }}
          />
        )}
      </AnimatePresence>

      <SectionNav />
      <CelebrationFX />
      <CustomizeDrawer open={customizeOpen} onClose={() => setCustomizeOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ExperienceProvider>
      <ExperienceInner />
    </ExperienceProvider>
  );
}
