import { useState, useEffect, useCallback, useMemo, memo } from 'react';

interface Section {
  id: string;
  label: string;
  icon: string;
}

function QuickNavComponent() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isExpanded, setIsExpanded] = useState(false);

  const sections: Section[] = useMemo(() => [
    { id: 'hero', label: 'Главная', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'new-arrivals', label: 'Новинки', icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z' },
    { id: 'collections', label: 'Коллекции', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { id: 'about', label: 'О магазине', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'vacancies', label: 'Вакансии', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { id: 'contacts', label: 'Контакты', icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z' },
  ], []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPosition = window.scrollY + 200;

          for (const section of sections) {
            const element = document.getElementById(section.id);
            if (element) {
              const { offsetTop, offsetHeight } = element;
              if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                setActiveSection(section.id);
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsExpanded(false);
  }, []);

  return (
    <div className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 z-[45] hidden lg:block">
      <div 
        className="relative"
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <nav className="flex flex-col gap-3" aria-label="Быстрая навигация">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <div key={section.id} className="relative group">
                <button
                  onClick={() => scrollToSection(section.id)}
                  className={`relative flex items-center focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-full ${
                    isActive 
                      ? 'w-12 h-12' 
                      : 'w-3 h-3 hover:w-4 hover:h-4'
                  }`}
                  data-custom-transition="true"
                  style={{
                    backgroundColor: isActive ? '#5C2222' : '#D4AF37',
                    transition: 'all 600ms cubic-bezier(0.25, 0.1, 0.25, 1)',
                    border: isActive ? '2px solid #D4AF37' : 'none',
                  }}
                  aria-label={section.label}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {isActive && (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#D4AF37"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                      <path d={section.icon} />
                    </svg>
                  )}
                </button>
                
                {/* Tooltip */}
                <div
                  data-custom-transition="true"
                  className="absolute left-full ml-4 top-1/2 -translate-y-1/2 px-3 py-2 bg-[#5C2222] text-[#F5F0E6] rounded-lg whitespace-nowrap pointer-events-none opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                  style={{
                    fontSize: '14px',
                    fontWeight: 500,
                    transition: 'all 600ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                  }}
                >
                  {section.label}
                  <div
                    className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent"
                    style={{ borderRightColor: '#5C2222' }}
                  />
                </div>
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export const QuickNav = memo(QuickNavComponent);