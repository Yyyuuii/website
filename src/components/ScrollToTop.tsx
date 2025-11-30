import { useState, useEffect, useCallback, memo } from 'react';

function ScrollToTopComponent() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const toggleVisibility = () => {
      if (!ticking) {
        const rafCallback = () => {
          const scrollTop = window.pageYOffset || window.scrollY || document.documentElement.scrollTop || 0;
          const windowHeight = window.innerHeight || document.documentElement.clientHeight || 0;
          const documentHeight = document.documentElement.scrollHeight || document.body.scrollHeight || 0;
          
          if (scrollTop > 300) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }

          // Calculate scroll progress with safe division
          const maxScroll = documentHeight - windowHeight;
          const scrollPercent = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
          setScrollProgress(scrollPercent);
          
          ticking = false;
        };

        // Cross-browser requestAnimationFrame
        if (window.requestAnimationFrame) {
          window.requestAnimationFrame(rafCallback);
        } else if (window.webkitRequestAnimationFrame) {
          window.webkitRequestAnimationFrame(rafCallback);
        } else {
          setTimeout(rafCallback, 16);
        }
        
        ticking = true;
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  // Detect modal open state
  useEffect(() => {
    const checkModalState = () => {
      // Check for modal dialogs with role="dialog"
      const modalDialog = document.querySelector('[role="dialog"]');
      // Check for Radix UI alert dialog overlay with open state
      const radixOverlay = document.querySelector('[data-slot="alert-dialog-overlay"][data-state="open"]');
      
      // Check for any fixed full-screen overlay (more compatible approach)
      // Look for elements with specific class pattern instead of chained selectors
      let fixedOverlay = null;
      const potentialOverlays = document.querySelectorAll('.fixed');
      for (let i = 0; i < potentialOverlays.length; i++) {
        const el = potentialOverlays[i];
        const classList = el.className;
        if (classList.indexOf('inset-0') !== -1 && classList.indexOf('z-50') !== -1) {
          fixedOverlay = el;
          break;
        }
      }
      
      setIsModalOpen(!!(modalDialog || radixOverlay || fixedOverlay));
    };

    // Check initially
    checkModalState();

    // Check if MutationObserver is supported (IE11+, iOS 6+, Android 4.4+)
    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver(checkModalState);
      
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-state', 'role', 'class'],
      });

      return () => {
        observer.disconnect();
      };
    } else {
      // Fallback for very old browsers - check periodically
      const interval = setInterval(checkModalState, 500);
      return () => {
        clearInterval(interval);
      };
    }
  }, []);

  const scrollToTop = useCallback(() => {
    // Custom smooth scroll with better easing for longer distances
    const startPosition = window.pageYOffset || window.scrollY || document.documentElement.scrollTop || 0;
    const targetPosition = 0;
    const distance = startPosition - targetPosition;
    
    // Duration calculation with safe min/max (1000-1800ms based on distance) - более плавная анимация
    let duration = distance / 1.5;
    if (duration < 1000) duration = 1000;
    if (duration > 1800) duration = 1800;
    
    let startTime = null;

    // Easing function for smoother animation (easeInOutCubic) - compatible version
    const easeInOutCubic = (t) => {
      if (t < 0.5) {
        return 4 * t * t * t;
      } else {
        // Avoid Math.pow with negative base for better compatibility
        const f = (2 * t) - 2;
        return 1 - (f * f * f) / 2;
      }
    };

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      let progress = timeElapsed / duration;
      if (progress > 1) progress = 1;
      
      const ease = easeInOutCubic(progress);
      const newPosition = startPosition - (distance * ease);
      
      // Compatible scroll method
      if (window.scrollTo) {
        window.scrollTo(0, newPosition);
      } else {
        document.documentElement.scrollTop = newPosition;
        document.body.scrollTop = newPosition;
      }
      
      if (progress < 1) {
        // Cross-browser requestAnimationFrame with fallback
        if (window.requestAnimationFrame) {
          window.requestAnimationFrame(animation);
        } else if (window.webkitRequestAnimationFrame) {
          window.webkitRequestAnimationFrame(animation);
        } else {
          setTimeout(animation, 16);
        }
      }
    };

    // Start animation with cross-browser support
    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(animation);
    } else if (window.webkitRequestAnimationFrame) {
      window.webkitRequestAnimationFrame(animation);
    } else {
      setTimeout(animation, 16);
    }
  }, []);

  // Calculate circle progress
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollProgress / 100) * circumference;

  // Hide button if modal is open or not scrolled enough
  const shouldShow = isVisible && !isModalOpen;

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[60] rounded-full shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/50 group transition-all ${
        shouldShow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
      data-custom-transition="true"
      style={{
        backgroundColor: '#5C2222',
        width: '56px',
        height: '56px',
        transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1), transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}
      onMouseEnter={(e) => {
        if (shouldShow) e.currentTarget.style.transform = 'scale(1.1)';
      }}
      onMouseLeave={(e) => {
        if (shouldShow) e.currentTarget.style.transform = 'scale(1)';
      }}
      aria-label="Вернуться наверх страницы"
      aria-hidden={!shouldShow}
      tabIndex={shouldShow ? 0 : -1}
    >
      {/* Progress circle */}
      <svg 
        className="absolute inset-0 -rotate-90"
        width="56" 
        height="56"
        style={{ pointerEvents: 'none' }}
      >
        <circle
          cx="28"
          cy="28"
          r={radius}
          stroke="#D4AF37"
          strokeWidth="3"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ 
            strokeLinecap: 'round',
            transition: 'stroke-dashoffset 600ms cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        />
      </svg>
      
      {/* Arrow icon */}
      <svg 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="#D4AF37" 
        strokeWidth="2.5"
        strokeLinecap="round" 
        strokeLinejoin="round"
        data-custom-transition="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:-translate-y-[14px]"
        style={{ 
          pointerEvents: 'none',
          transition: 'transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  );
}

export const ScrollToTop = memo(ScrollToTopComponent);
