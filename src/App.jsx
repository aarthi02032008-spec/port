import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import ResumeModal from './components/modals/ResumeModal';
import AboutSection from './components/sections/AboutSection';
import AchievementsSection from './components/sections/AchievementsSection';
import ContactSection from './components/sections/ContactSection';
import EducationSection from './components/sections/EducationSection';
import HeroSection from './components/sections/HeroSection';
import LearningAndGoalsSection from './components/sections/LearningAndGoalsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface-light text-slate-900 transition-colors duration-300 dark:bg-surface-dark dark:text-zinc-100">
        <Navbar
          isDark={isDark}
          toggleTheme={toggleTheme}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <LearningAndGoalsSection />
          <ContactSection />
        </main>

        <Footer />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
