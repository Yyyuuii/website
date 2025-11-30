import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCallback, memo } from 'react';

function HeroComponent() {
  const scrollToNewArrivals = useCallback(() => {
    const element = document.getElementById('new-arrivals');
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  return (
    <section 
      id="hero"
      className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden"
      style={{
        backgroundColor: '#5C2222',
      }}
    >
      {/* Animated fabric effect using CSS gradients */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: `
            linear-gradient(135deg, 
              rgba(92, 34, 34, 0.2) 0%,
              rgba(150, 70, 70, 0.8) 20%,
              rgba(180, 90, 90, 1) 40%,
              rgba(150, 70, 70, 0.8) 60%,
              rgba(92, 34, 34, 0.2) 80%,
              rgba(150, 70, 70, 0.8) 100%
            )
          `,
          backgroundSize: '200% 200%',
          animation: 'fabricFlow 20s ease-in-out infinite',
        }}
      />
      
      {/* Secondary wave layer */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 50%, 
              rgba(180, 100, 100, 0.6) 0%,
              rgba(120, 60, 60, 0.3) 30%,
              rgba(92, 34, 34, 0) 60%
            )
          `,
          animation: 'fabricFlow 16s ease-in-out infinite reverse',
        }}
      />
      
      {/* Third shimmer layer */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: `
            linear-gradient(45deg, 
              transparent 30%,
              rgba(150, 80, 80, 0.65) 50%,
              transparent 70%
            )
          `,
          backgroundSize: '300% 300%',
          animation: 'fabricFlow 24s ease-in-out infinite !important',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <p 
          className="font-['Cormorant_Garamond'] mb-6 md:mb-10 italic text-lg md:text-2xl"
          style={{
            color: '#D4AF37',
          }}
        >
          Женская одежда и белье премиум-класса
        </p>

        <h1 className="mb-10 md:mb-16 text-white text-3xl md:text-5xl">
          Элегия — для тех, кто ценит совершенство
        </h1>

        <button
          onClick={scrollToNewArrivals}
          className="hero-cta-button px-8 py-4 border-2 rounded-lg border-[#D4AF37] bg-transparent text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#5C2222] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/50 min-h-[48px]"
          data-smooth-transition="true"
          style={{
            fontWeight: 600,
            fontSize: 'var(--font-size-base)',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          aria-label="Перейти к разделу новых поступлений"
        >
          Посмотреть новинки
        </button>
      </div>

      {/* Decorative flower accents in corners */}
      <div className="absolute top-6 left-6 opacity-15" aria-hidden="true">
        <svg width="60" height="36" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>
      <div className="absolute bottom-6 right-6 opacity-15 rotate-180" aria-hidden="true">
        <svg width="60" height="36" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>
    </section>
  );
}

export const Hero = memo(HeroComponent);