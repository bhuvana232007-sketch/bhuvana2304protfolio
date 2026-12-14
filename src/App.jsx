import { useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryExplorer from './components/CategoryExplorer';
import AboutSection from './components/AboutSection';
import ExperienceCertsSection from './components/ExperienceCertsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('skills');
  const [resumeOpen, setResumeOpen] = useState(false);
  const detailPanelRef = useRef(null);

  const handleSelectCategory = (categoryId, shouldScroll = false) => {
    setActiveCategory(categoryId);

    if (shouldScroll) {
      requestAnimationFrame(() => {
        if (detailPanelRef.current) {
          detailPanelRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }
      });
    }
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content">
        <Hero onOpenResume={() => setResumeOpen(true)} />

        <CategoryExplorer
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          detailPanelRef={detailPanelRef}
        />

        <AboutSection />

        <ExperienceCertsSection />

        <ContactSection />
      </main>

      <Footer onSelectCategory={handleSelectCategory} />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
