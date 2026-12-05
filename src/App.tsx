import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AppShell } from './components/layout/AppShell';
import { portfolioConfig } from './config/portfolio';
import { PortfolioUIProvider } from './context/PortfolioUIContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { ContactPage } from './pages/ContactPage';
import { EducationPage } from './pages/EducationPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HackathonsPage } from './pages/HackathonsPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SkillsPage } from './pages/SkillsPage';
import { SocialsPage } from './pages/SocialsPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Profile',
  '/home': 'Home',
  '/projects': 'Projects',
  '/education': 'Education',
  '/experience': 'Experience',
  '/hackathons': 'Hackathons',
  '/skills': 'Skills',
  '/socials': 'Social Profiles',
  '/contact': 'Contact',
};

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const pageTitle = ROUTE_TITLES[location.pathname] || 'Portfolio';
    document.title = `${pageTitle} · ${portfolioConfig.profile.fullName}`;
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.14, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<ProfilePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/hackathons" element={<HackathonsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/socials" element={<SocialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <PortfolioUIProvider>
            <BrowserRouter>
              <AppShell>
                <AnimatedRoutes />
              </AppShell>
            </BrowserRouter>
          </PortfolioUIProvider>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
