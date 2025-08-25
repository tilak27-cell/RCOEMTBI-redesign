import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { ObjectivesSection } from "./components/ObjectivesSection";
import { AchievementsSection } from "./components/AchievementsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { AboutPage } from "./components/pages/AboutPage";
import { ProgramsPage } from "./components/pages/ProgramsPage";
import { StartupsPage } from "./components/pages/StartupsPage";
import { MentorsPage } from "./components/pages/MentorsPage";
import { ECellPage } from "./components/pages/ECellPage";
import { BlogPage } from "./components/pages/BlogPage";
import { ContactPage } from "./components/pages/ContactPage";
import { Loader2 } from "lucide-react";

function AppContent() {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <motion.main
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              <HeroSection />
              <ObjectivesSection />
              <AchievementsSection />
              <ContactSection />
            </motion.main>
          } />
          
          <Route path="/about" element={<AboutPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/startups" element={<StartupsPage />} />
          <Route path="/mentors" element={<MentorsPage />} />
          <Route path="/ecell" element={<ECellPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
          {/* Redirect any unknown paths to home */}
          <Route path="*" element={
            <motion.main
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              <HeroSection />
              <ObjectivesSection />
              <AchievementsSection />
              <ContactSection />
            </motion.main>
          } />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}