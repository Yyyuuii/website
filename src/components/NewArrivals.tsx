import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import homeSetImage from 'figma:asset/27507f96144113bb5c326b46f81fe2b6bc08ea21.png';
import eveningDressImage from 'figma:asset/7844ca2569c623960e5ac9a89142f732434ca922.png';
import warmBlouseImage from 'figma:asset/4e50a0f99c9346a351b2c5e490f646e943fe38da.png';
import { ElegiaLogo } from './ElegiaLogo';

const products = [
  {
    id: 1,
    name: 'Домашний комплект «Грация»',
    description: 'Элегантное платье с халатом, размеры 44–50',
    availability: '3-й микрорайон, 35, 1 этаж',
    image: homeSetImage,
    fullDescription: 'Изысканный домашний комплект «Грация» - это воплощение комфорта и элегантности. Нежное платье с кружевной отделкой дополнено роскошным халатом с цветочным узором, создавая образ утонченной домашней изысканности.',
    details: [
      'В комплекте: платье с кружевом и халат',
      'Материал: премиальная вискоза с эластаном',
      'Кружевная отделка ручной работы',
      'Халат с изящным цветочным принтом',
      'Цвета: глубокий чёрный с серым узором'
    ],
    care: 'Деликатная стирка при температуре 30°C, не отбеливать, сушить вдали от прямых солнечных лучей'
  },
  {
    id: 2,
    name: 'Вечернее платье «Сияние»',
    description: 'Элегантное платье с люрексом, размеры 44–52',
    availability: '3-й микрорайон, 35, 1 этаж',
    image: eveningDressImage,
    fullDescription: 'Изысканное вечернее платье «Сияние» – воплощение элегантности и утончённости. Чёрное платье с благородным блеском люрекса и полупрозрачными вставками создаёт образ уверенной и стильной женщины. В комплекте идёт блистающая серебряная сумочка.',
    details: [
      'Материал: трикотаж с добавлением люрекса',
      'Полупрозрачные сетчатые вставки на рукавах и декольте',
      'Элегантный приталенный силуэт',
      'В комплекте: серебряная сумочка на цепочке',
      'Длина: до колена',
      'Идеально для вечерних мероприятий и торжеств'
    ],
    care: 'Деликатная стирка при температуре 30°C, не отбеливать, гладить с изнанки через ткань'
  },
  {
    id: 3,
    name: 'Тёплая блуза «Сафари»',
    description: 'Турецкий трикотаж, размеры 44–54',
    availability: '3-й микрорайон, 35, 1 этаж',
    image: warmBlouseImage,
    fullDescription: 'Стильная тёплая блуза «Сафари» турецкого производства с эффектным анималистичным принтом. Мягкий трикотаж и комфортный крой создают образ современной и уверенной женщины. Высокий воротник и свободный силуэт обеспечивают максимальный комфорт.',
    details: [
      'Материал: премиальный турецкий трикотаж',
      'Анималистичный принт «зебра» в чёрно-белой гамме',
      'Высокий воротник-стойка',
      'Свободный комфортный крой',
      'Длинные рукава с манжетами',
      'Идеально для осенне-зимнего сезона'
    ],
    care: 'Стирка при температуре 30°C, не отбеливать, сушить в расправленном виде'
  },
];

export function NewArrivals() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCardId, setActiveCardId] = useState<number | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    // Debounced resize handler for better performance
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkMobile, 150);
    };
    
    checkMobile();
    window.addEventListener('resize', handleResize, { passive: true });
    
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSlide = useCallback((index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const firstCard = container.querySelector('.product-card') as HTMLElement;
      if (firstCard) {
        const cardWidth = firstCard.offsetWidth;
        const gap = 24; // gap-6 = 24px
        const scrollPosition = index * (cardWidth + gap);
        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }
      setCurrentSlide(index);
    }
  }, []);

  const nextSlide = useCallback(() => {
    const next = currentSlide < products.length - 1 ? currentSlide + 1 : 0;
    scrollToSlide(next);
    setActiveCardId(null);
  }, [currentSlide, scrollToSlide]);

  const prevSlide = useCallback(() => {
    const prev = currentSlide > 0 ? currentSlide - 1 : products.length - 1;
    scrollToSlide(prev);
    setActiveCardId(null);
  }, [currentSlide, scrollToSlide]);

  const handleCardClick = useCallback((product: typeof products[0]) => {
    if (isMobile) {
      if (activeCardId === product.id) {
        setSelectedProduct(product);
      } else {
        setActiveCardId(product.id);
      }
    } else {
      setSelectedProduct(product);
    }
  }, [isMobile, activeCardId]);

  const handleImageClick = useCallback((e: React.MouseEvent, product: typeof products[0]) => {
    if (isMobile) {
      e.stopPropagation();
      if (activeCardId === product.id) {
        setActiveCardId(null);
      } else {
        setActiveCardId(product.id);
      }
    }
  }, [isMobile, activeCardId]);

  return (
    <section id="new-arrivals" className="py-20 px-4 bg-white relative overflow-hidden">
      {/* Animated floating leaves background */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Animated floating leaves */}
        <div 
          className="absolute opacity-30"
          style={{
            top: '8%',
            left: '3%',
            animation: 'floatBranch1 20s ease-in-out infinite',
          }}
        >
          <svg width="160" height="200" viewBox="0 0 120 150" fill="none">
            {/* Realistic leaf with veins */}
            <path 
              d="M60 10 Q75 40, 78 75 Q75 110, 60 140 Q45 110, 42 75 Q45 40, 60 10" 
              fill="#D4AF37" 
              opacity="0.35"
            />
            {/* Central vein */}
            <path 
              d="M60 10 L60 140" 
              stroke="#D4AF37" 
              strokeWidth="1" 
              opacity="0.45"
            />
            {/* Side veins */}
            <path 
              d="M60 30 Q68 40, 72 50" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
            <path 
              d="M60 30 Q52 40, 48 50" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
            <path 
              d="M60 55 Q69 62, 74 72" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
            <path 
              d="M60 55 Q51 62, 46 72" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
            <path 
              d="M60 85 Q68 92, 72 100" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
            <path 
              d="M60 85 Q52 92, 48 100" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
            <path 
              d="M60 110 Q66 115, 68 122" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
            <path 
              d="M60 110 Q54 115, 52 122" 
              stroke="#D4AF37" 
              strokeWidth="0.7" 
              opacity="0.4"
            />
          </svg>
        </div>
        
        <div 
          className="absolute opacity-28"
          style={{
            bottom: '10%',
            right: '5%',
            animation: 'floatBranch2 24s ease-in-out infinite',
          }}
        >
          <svg width="180" height="220" viewBox="0 0 135 165" fill="none">
            {/* Realistic leaf with veins */}
            <path 
              d="M67 8 Q84 42, 88 82 Q85 122, 67 155 Q49 122, 46 82 Q50 42, 67 8" 
              fill="#5C2222" 
              opacity="0.32"
            />
            {/* Central vein */}
            <path 
              d="M67 8 L67 155" 
              stroke="#5C2222" 
              strokeWidth="1.2" 
              opacity="0.4"
            />
            {/* Side veins */}
            <path 
              d="M67 28 Q76 38, 81 52" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
            <path 
              d="M67 28 Q58 38, 53 52" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
            <path 
              d="M67 60 Q77 68, 83 80" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
            <path 
              d="M67 60 Q57 68, 51 80" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
            <path 
              d="M67 95 Q76 103, 81 115" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
            <path 
              d="M67 95 Q58 103, 53 115" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
            <path 
              d="M67 125 Q74 132, 78 142" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
            <path 
              d="M67 125 Q60 132, 56 142" 
              stroke="#5C2222" 
              strokeWidth="0.8" 
              opacity="0.35"
            />
          </svg>
        </div>

        <div 
          className="absolute opacity-30"
          style={{
            top: '30%',
            right: '2%',
            animation: 'floatBranch3 22s ease-in-out infinite',
          }}
        >
          <svg width="170" height="210" viewBox="0 0 128 158" fill="none">
            {/* Realistic leaf with veins */}
            <path 
              d="M64 5 Q80 38, 84 78 Q81 118, 64 150 Q47 118, 44 78 Q48 38, 64 5" 
              fill="#D4AF37" 
              opacity="0.33"
            />
            {/* Central vein */}
            <path 
              d="M64 5 L64 150" 
              stroke="#D4AF37" 
              strokeWidth="1.1" 
              opacity="0.42"
            />
            {/* Side veins */}
            <path 
              d="M64 25 Q73 35, 78 48" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
            <path 
              d="M64 25 Q55 35, 50 48" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
            <path 
              d="M64 56 Q74 64, 79 76" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
            <path 
              d="M64 56 Q54 64, 49 76" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
            <path 
              d="M64 90 Q73 98, 78 110" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
            <path 
              d="M64 90 Q55 98, 50 110" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
            <path 
              d="M64 120 Q71 127, 75 137" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
            <path 
              d="M64 120 Q57 127, 53 137" 
              stroke="#D4AF37" 
              strokeWidth="0.75" 
              opacity="0.38"
            />
          </svg>
        </div>

        <div 
          className="absolute opacity-28"
          style={{
            top: '55%',
            left: '8%',
            animation: 'floatBranch1 26s ease-in-out infinite',
          }}
        >
          <svg width="165" height="205" viewBox="0 0 124 154" fill="none">
            {/* Realistic leaf with veins */}
            <path 
              d="M62 7 Q78 39, 82 77 Q79 115, 62 147 Q45 115, 42 77 Q46 39, 62 7" 
              fill="#D4AF37" 
              opacity="0.34"
            />
            {/* Central vein */}
            <path 
              d="M62 7 L62 147" 
              stroke="#D4AF37" 
              strokeWidth="1.05" 
              opacity="0.43"
            />
            {/* Side veins */}
            <path 
              d="M62 26 Q71 36, 76 48" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
            <path 
              d="M62 26 Q53 36, 48 48" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
            <path 
              d="M62 58 Q72 66, 77 78" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
            <path 
              d="M62 58 Q52 66, 47 78" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
            <path 
              d="M62 92 Q71 100, 76 112" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
            <path 
              d="M62 92 Q53 100, 48 112" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
            <path 
              d="M62 122 Q69 129, 73 139" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
            <path 
              d="M62 122 Q55 129, 51 139" 
              stroke="#D4AF37" 
              strokeWidth="0.72" 
              opacity="0.39"
            />
          </svg>
        </div>
      </div>

      {/* Decorative flower accents */}
      <div className="absolute top-6 left-6 opacity-10 z-10" aria-hidden="true">
        <svg width="60" height="36" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>
      <div className="absolute bottom-6 right-6 opacity-10 rotate-180 z-10" aria-hidden="true">
        <svg width="60" height="36" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="mb-4 md:mb-6 text-2xl md:text-4xl">Новые поступления</h2>
          <div className="w-24 md:w-32 h-px bg-[#D4AF37] mx-auto"></div>
          <p className="mt-4 md:mt-6 font-['Cormorant_Garamond'] italic max-w-2xl mx-auto text-base md:text-xl px-4" style={{ color: '#5C2222', lineHeight: '1.6' }}>
            Изысканные коллекции для ценителей качества
          </p>
        </div>

        <div className="relative">
          {/* Mobile navigation arrows */}
          <button
            onClick={prevSlide}
            data-custom-transition="true"
            className="lg:hidden absolute left-2 z-20 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] flex items-center justify-center"
            style={{ 
              color: '#5C2222', 
              top: '200px', 
              minWidth: '48px', 
              minHeight: '48px',
              transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
            }}
            aria-label="Предыдущий товар"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button
            onClick={nextSlide}
            data-custom-transition="true"
            className="lg:hidden absolute right-2 z-20 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] flex items-center justify-center"
            aria-label="Следующий товар"
            style={{ 
              color: '#5C2222', 
              top: '200px', 
              minWidth: '48px', 
              minHeight: '48px',
              transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          <div 
            ref={scrollContainerRef}
            className="flex lg:grid lg:grid-cols-3 gap-6 lg:gap-12 overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory lg:snap-none lg:justify-items-center pb-4 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 scrollbar-hide"
            style={{ scrollSnapType: 'x mandatory' }}
            onScroll={useCallback((e: React.UIEvent<HTMLDivElement>) => {
            if (window.innerWidth < 1024) {
              const container = e.currentTarget;
              const firstCard = container.querySelector('.product-card') as HTMLElement;
              if (firstCard) {
                const scrollLeft = container.scrollLeft;
                const cardWidth = firstCard.offsetWidth;
                const gap = 24;
                const newSlide = Math.round(scrollLeft / (cardWidth + gap));
                if (newSlide !== currentSlide && newSlide >= 0 && newSlide < products.length) {
                  setCurrentSlide(newSlide);
                  setActiveCardId(null);
                }
              }
            }
          }, [currentSlide])}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card group relative w-[85vw] lg:w-full max-w-md flex-shrink-0 lg:flex-shrink snap-center overflow-hidden cursor-pointer rounded-lg focus-within:ring-2 focus-within:ring-[#D4AF37] focus-within:ring-offset-4"
              style={{ scrollSnapAlign: 'center', scrollSnapStop: 'always' }}
              onClick={() => handleCardClick(product)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(product);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Посмотреть детали: ${product.name}`}
            >
              <div 
                className="relative h-[400px] md:h-[500px] overflow-hidden rounded-lg"
                onClick={(e) => handleImageClick(e, product)}
                onMouseEnter={() => setHoveredCardId(product.id)}
                onMouseLeave={() => setHoveredCardId(null)}
              >
                <ImageWithFallback
                  src={product.image}
                  alt={`${product.name} - ${product.description}`}
                  data-custom-transition="true"
                  className="w-full h-full object-cover"
                  style={{
                    ...(product.id === 1 ? { objectPosition: 'center -10%', transform: hoveredCardId === product.id ? 'scale(1.17)' : 'scale(1.1)' } :
                    product.id === 2 ? { objectPosition: 'center 30%', transform: hoveredCardId === product.id ? 'scale(1.17)' : 'scale(1.1)' } :
                    product.id === 3 ? { objectPosition: 'center 35%', transform: hoveredCardId === product.id ? 'scale(1.47)' : 'scale(1.4)' } : 
                    { transform: hoveredCardId === product.id ? 'scale(1.47)' : 'scale(1.4)' }),
                    transition: 'transform 800ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                  }}
                  loading="lazy"
                />

                {/* Logo watermark */}
                <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />
                
                {/* Hover overlay */}
                <div 
                  className={`absolute inset-0 flex items-end justify-center pb-12 bg-black/15 ${hoveredCardId === product.id ? 'opacity-100' : 'opacity-0'}`}
                  data-custom-transition="true"
                  style={{
                    transition: 'opacity 800ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                  }}
                >
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                    data-custom-transition="true"
                    className="px-6 py-3 border-2 bg-white/10 backdrop-blur-sm rounded-lg text-[#D4AF37] border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#5C2222] hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    style={{
                      fontSize: '18px',
                      fontWeight: 600,
                      transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                    }}
                  >
                    Подробнее
                  </button>
                </div>
              </div>

              <div className="mt-6 text-center">
                <h3 className="mb-2">{product.name}</h3>
                <p 
                  className="mb-1"
                  style={{
                    fontSize: '16px',
                    color: '#666666',
                  }}
                >
                  {product.description}
                </p>
                <p 
                  style={{
                    fontSize: '16px',
                    color: '#666666',
                  }}
                >
                  {product.availability}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

        {/* Mobile slide indicators */}
        <div className="flex lg:hidden justify-center gap-2 mt-6">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToSlide(index)}
              data-custom-transition="true"
              className={`w-2 h-2 rounded-full focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 ${
                currentSlide === index 
                  ? 'bg-[#D4AF37] w-8' 
                  : 'bg-[#D4AF37]/30 hover:bg-[#D4AF37]/50'
              }`}
              style={{
                transition: 'all 600ms cubic-bezier(0.25, 0.1, 0.25, 1)'
              }}
              aria-label={`Перейти к товару ${index + 1}`}
              aria-current={currentSlide === index}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          data-custom-transition="true"
          style={{
            animation: 'fadeIn 500ms cubic-bezier(0.25, 0.1, 0.25, 1)'
          }}
        >
          <div 
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            data-custom-transition="true"
            style={{
              animation: 'slideUp 600ms cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image */}
              <div className="relative h-[400px] md:min-h-[600px]" style={{ backgroundColor: '#F5F0E6' }}>
                <ImageWithFallback
                  src={selectedProduct.image}
                  alt={`Детальное изображение ${selectedProduct.name}`}
                  className="w-full h-full object-contain p-4"
                />
                {/* Logo watermark */}
                <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />
              </div>

              {/* Content */}
              <div className="p-8 md:p-10">
                <div className="flex justify-between items-start mb-6">
                  <h2 id="modal-title" className="pr-8" style={{ fontSize: '28px', color: '#5C2222' }}>
                    {selectedProduct.name}
                  </h2>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    data-custom-transition="true"
                    className="text-gray-400 hover:text-[#5C2222] flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-lg p-2"
                    style={{
                      transition: 'color 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                    }}
                    aria-label="Закрыть диалоговое окно"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="w-24 h-px bg-[#D4AF37] mb-6"></div>

                <p className="mb-6" style={{ fontSize: '17px', lineHeight: '1.8', color: '#333' }}>
                  {selectedProduct.fullDescription}
                </p>

                <div className="mb-6">
                  <h3 className="mb-4" style={{ fontSize: '20px', color: '#5C2222' }}>
                    Характеристики
                  </h3>
                  <ul className="space-y-3">
                    {selectedProduct.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-3" style={{ fontSize: '16px', color: '#666', lineHeight: '1.7' }}>
                        <span style={{ color: '#D4AF37', fontSize: '18px' }}>✦</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-[#D4AF37]/30">
                  <h3 className="mb-3" style={{ fontSize: '18px', color: '#5C2222' }}>
                    Уход за изделиями
                  </h3>
                  <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.7', fontStyle: 'italic' }}>
                    {selectedProduct.care}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#D4AF37]/30">
                  <p className="text-center font-['Cormorant_Garamond'] italic" style={{ fontSize: '17px', color: '#5C2222' }}>
                    Приходите примерить в наш магазин
                  </p>
                  <p className="text-center mt-2" style={{ fontSize: '16px', color: '#D4AF37', fontWeight: 600 }}>
                    {selectedProduct.availability}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
