import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { NewArrivals } from './components/NewArrivals';
import { SeasonalInspiration } from './components/SeasonalInspiration';
import { StyleDetails } from './components/StyleDetails';
import { InvisibleSupport } from './components/InvisibleSupport';
import { AboutStore } from './components/AboutStore';
import { Vacancies } from './components/Vacancies';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { QuickNav } from './components/QuickNav';

export default function App() {
  // Элегантный информационный сайт магазина «Элегия» с плавными премиальными анимациями (700-1200ms)
  return (
    <div className="min-h-screen" lang="ru">
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-[#D4AF37] focus:text-white"
      >
        Перейти к основному контенту
      </a>
    
      <Header />
      
      {/* Add padding top to account for fixed header */}
      <main id="main-content" className="pt-20">
        <Hero />
        <NewArrivals />
        <div id="collections">
          <SeasonalInspiration />
          <StyleDetails />
          <InvisibleSupport />
        </div>
        <AboutStore />
        <Vacancies />
        <Contacts />
      </main>
      
      <Footer />
      <ScrollToTop />
      <QuickNav />
    </div>
  );
}