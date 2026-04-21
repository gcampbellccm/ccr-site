import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { About } from './components/About';
import { ForPatients } from './components/ForPatients';
import { ForSponsors } from './components/ForSponsors';
import { Studies } from './components/Studies';
import { StudyDetails } from './components/StudyDetails';
import { EligibilityCheck } from './components/EligibilityCheck';
import { Contact } from './components/Contact';
import { SiteProfile } from './components/SiteProfile';
import { StudyWizard } from './components/StudyWizard';
import { motion, AnimatePresence } from 'motion/react';
import { Study } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedStudy, setSelectedStudy] = useState<Study | null>(null);
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleViewDetails = (study: Study) => {
    setSelectedStudy(study);
    setCurrentPage('study-details');
  };

  const handleCheckEligibility = (study: Study) => {
    setSelectedStudy(study);
    setCurrentPage('eligibility');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} onOpenWizard={() => setIsWizardOpen(true)} />;
      case 'about':
        return <About />;
      case 'patients':
        return <ForPatients onOpenWizard={() => setIsWizardOpen(true)} />;
      case 'sponsors':
        return <ForSponsors onPageChange={setCurrentPage} />;
      case 'studies':
        return <Studies 
          onPageChange={setCurrentPage} 
          onViewDetails={handleViewDetails}
          onCheckEligibility={handleCheckEligibility}
        />;
      case 'study-details':
        return selectedStudy ? (
          <StudyDetails 
            study={selectedStudy} 
            onBack={() => setCurrentPage('studies')} 
            onCheckEligibility={() => setCurrentPage('eligibility')}
          />
        ) : <Home onPageChange={setCurrentPage} onOpenWizard={() => setIsWizardOpen(true)} />;
      case 'eligibility':
        return selectedStudy ? (
          <EligibilityCheck 
            study={selectedStudy} 
            onBack={() => setCurrentPage('study-details')} 
            onComplete={() => setCurrentPage('contact')}
          />
        ) : <Home onPageChange={setCurrentPage} onOpenWizard={() => setIsWizardOpen(true)} />;
      case 'contact':
        return <Contact />;
      case 'site-profile':
        return <SiteProfile />;
      default:
        return <Home onPageChange={setCurrentPage} onOpenWizard={() => setIsWizardOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {isWizardOpen && <StudyWizard onClose={() => setIsWizardOpen(false)} />}
      </AnimatePresence>

      <Footer onPageChange={setCurrentPage} />
    </div>
  );
}
