import { Logo } from './Logo';
import { useState, useEffect, useCallback, useMemo } from 'react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Главная');
  const [scrollProgress, setScrollProgress] = useState(0);
  const menuItems = useMemo(() => ['Главная', 'Новинки', 'Коллекции', 'О магазине', 'Вакансии', 'Контакты'], []);

  const sectionMap = useMemo(() => ({
    'Главная': 'hero',
    'Новинки': 'new-arrivals',
    'Коллекции': 'collections',
    'О магазине': 'about',
    'Вакансии': 'vacancies',
    'Контакты': 'contacts'
  }), []);

  const scrollToSection = useCallback((item: string) => {
    const sectionId = sectionMap[item as keyof typeof sectionMap];

    if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
      setIsMobileMenuOpen(false);
    }
  }, [sectionMap]);

  // Track active section on scroll and smooth progress
  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      // Calculate smooth scroll progress without jerks
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset || window.scrollY || document.documentElement.scrollTop || 0;
      
      // Safe calculation with fallback
      const maxScroll = documentHeight - windowHeight;
      const rawPercent = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
      
      // Clamp between 0 and 100 for smooth edges (compatible way)
      let scrollPercent = rawPercent;
      if (scrollPercent < 0) scrollPercent = 0;
      if (scrollPercent > 100) scrollPercent = 100;
      
      setScrollProgress(scrollPercent);

      // Track active section independently
      const sections = ['hero', 'new-arrivals', 'collections', 'about', 'vacancies', 'contacts'];
      const currentScrollY = window.pageYOffset || window.scrollY || document.documentElement.scrollTop || 0;
      const scrollPosition = currentScrollY + 150;

      for (let i = 0; i < sections.length; i++) {
        const sectionId = sections[i];
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            const sectionNames = {
              'hero': 'Главная',
              'new-arrivals': 'Новинки',
              'collections': 'Коллекции',
              'about': 'О магазине',
              'vacancies': 'Вакансии',
              'contacts': 'Контакты'
            };
            const sectionName = sectionNames[sectionId];
            if (sectionName) setActiveSection(sectionName);
            break;
          }
        }
      }
      
      rafId = null;
    };

    const handleScroll = () => {
      // Cancel previous frame to ensure smooth updates
      if (rafId !== null) {
        // Fallback for older browsers
        if (window.cancelAnimationFrame) {
          window.cancelAnimationFrame(rafId);
        } else if (window.webkitCancelAnimationFrame) {
          window.webkitCancelAnimationFrame(rafId);
        }
      }
      // Request new frame for smooth, non-jerky updates with fallback
      if (window.requestAnimationFrame) {
        rafId = window.requestAnimationFrame(updateProgress);
      } else if (window.webkitRequestAnimationFrame) {
        rafId = window.webkitRequestAnimationFrame(updateProgress);
      } else {
        // Fallback for very old browsers
        rafId = setTimeout(updateProgress, 16);
      }
    };

    // Initial calculation
    updateProgress();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        if (window.cancelAnimationFrame) {
          window.cancelAnimationFrame(rafId);
        } else if (window.webkitCancelAnimationFrame) {
          window.webkitCancelAnimationFrame(rafId);
        } else {
          clearTimeout(rafId);
        }
      }
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F5F0E6] shadow-sm">
      {/* Smooth progress bar - shows page scroll progress */}
      <div className="absolute bottom-0 left-0 right-0 h-1" style={{ backgroundColor: 'rgba(212, 175, 55, 0.2)' }}>
        <div 
          className="h-full bg-gradient-to-r from-[#5C2222] to-[#D4AF37]"
          data-custom-transition="true"
          style={{ 
            width: scrollProgress + '%',
            transition: 'width 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
          }}
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Прогресс прокрутки страницы"
        />
      </div>
      
      <div className="px-4 md:px-10 h-20 flex items-center justify-between">
        <div className="md:flex md:justify-start justify-start">
          <Logo size="large" />
        </div>
        
        <nav className="hidden md:flex items-center gap-4" role="navigation" aria-label="Основная навигация">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              data-custom-transition="true"
              className={`px-4 py-2 border-b-2 hover:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 text-[#5C2222] ${
                activeSection === item ? 'border-[#D4AF37] font-semibold' : 'border-transparent font-normal'
              }`}
              style={{
                fontSize: 'var(--font-size-sm)',
                transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1)',
              }}
              aria-current={activeSection === item ? 'page' : undefined}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button 
          className="md:hidden p-3 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-custom-transition="true"
          aria-label={isMobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMobileMenuOpen}
          style={{ minWidth: '48px', minHeight: '48px' }}
        >
          <div className="relative w-6 h-6">
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#5C2222" 
              strokeWidth="2"
              data-custom-transition="true"
              className=""
              style={{ 
                transform: isMobileMenuOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                opacity: isMobileMenuOpen ? 0 : 1,
                position: 'absolute',
                transition: 'all 500ms cubic-bezier(0.25, 0.1, 0.25, 1)'
              }}
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#5C2222" 
              strokeWidth="2"
              data-custom-transition="true"
              className=""
              style={{ 
                transform: isMobileMenuOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
                opacity: isMobileMenuOpen ? 1 : 0,
                position: 'absolute',
                transition: 'all 500ms cubic-bezier(0.25, 0.1, 0.25, 1)'
              }}
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden bg-[#F5F0E6] border-t border-[#D4AF37]/30 shadow-lg"
          style={{
            animation: 'slideDown 400ms cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          <nav className="flex flex-col py-4" role="navigation" aria-label="Мобильная навигация">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                data-custom-transition="true"
                className={`px-4 md:px-10 py-4 text-left hover:bg-[#5C2222]/5 border-b border-[#D4AF37]/10 last:border-b-0 focus:outline-none focus:bg-[#5C2222]/10 text-[#5C2222] min-h-[48px] ${
                  activeSection === item ? 'bg-[#5C2222]/5 font-semibold' : 'font-normal'
                }`}
                style={{
                  fontSize: 'var(--font-size-sm)',
                  transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1)',
                }}
                aria-current={activeSection === item ? 'page' : undefined}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}