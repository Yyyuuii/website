import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState, useEffect } from 'react';
import winterImage from 'figma:asset/6e502059d5e6dbeec7353ca4a0fd8a074ee18976.png';
import cityChicImage from 'figma:asset/b4a4e71dc1c46bba2a71d22a8864df58bb26dc24.png';
import nightgownImage from 'figma:asset/10d022902f535a6233595ae0a1c6c10ec997dbc9.png';
import { ElegiaLogo } from './ElegiaLogo';

const seasons = [
  {
    id: 1,
    title: 'Зимние прогулки',
    subtitle: 'Тепло и элегантность в каждом шаге',
    description: 'Элегантная зимняя шубка с роскошным меховым воротником. Дополненная изящным черным платьем и утепленными колготками для создания совершенного зимнего образа.',
    image: winterImage,
    mood: 'Первый снег',
    items: [
      {
        name: 'Зимняя шубка с меховым воротником',
        description: 'Утеплённая куртка-шубка с роскошным меховым воротником',
        details: 'Пышный меховой воротник из натурального меха, водоотталкивающая поверхность, утеплитель премиум-класса',
        occasion: 'Для праздничных прогулок в снежную погоду и особых зимних вечеров',
      },
      {
        name: 'Черное платье',
        description: 'Элегантное черное платье под шубку',
        details: 'Классический силуэт, плотная качественная ткань, идеальная посадка',
        occasion: 'Универсальная основа для зимнего образа',
      },
      {
        name: 'Черные капроновые колготки',
        description: 'Утепленные колготки с матовой текстурой',
        details: 'Высокая плотность, эластичный материал, сохраняют тепло',
        occasion: 'Завершают элегантный зимний образ',
      },
      {
        name: 'Кожаная сумка',
        description: 'Вместительная сумка из натуральной кожи',
        details: 'Ручная выделка кожи, множество отделений, съёмный ремень',
        occasion: 'Вмещает всё необходимое для зимнего дня',
      },
    ],
  },
  {
    id: 2,
    title: 'Городской шик',
    subtitle: 'Для тех, кто создает свой стиль',
    description: 'Шерстяное платье с высоким воротником идеально подходит для зимних городских прогулок. Леопардовая сумочка добавляет стильный акцент, а теплые колготки обеспечивают комфорт.',
    image: cityChicImage,
    mood: 'Утренний кофе',
    items: [
      {
        name: 'Шерстяное платье с высоким воротником',
        description: 'Теплое элегантное платье из качественной шерсти',
        details: 'Натуральная шерсть, высокий воротник, облегающий силуэт. Доступно в цветах: бежевый, серый, шоколад, капучино',
        occasion: 'От утреннего кофе до вечерних прогулок по городу',
      },
      {
        name: 'Леопардовая сумочка',
        description: 'Стильная сумка с анималистичным принтом',
        details: 'Леопардовый принт, структурированная форма, металлическая фурнитура, удобная ручка',
        occasion: 'Яркий акцент, который преображает любой образ',
      },
      {
        name: 'Черные теплые колготки',
        description: 'Утепленные колготки повышенной плотности',
        details: 'Высокая плотность, эластичный материал, сохраняют тепло, идеальная посадка',
        occasion: 'Комфорт и тепло в холодные зимние дни',
      },
      {
        name: 'Комплект белья',
        description: 'Невидимая основа элегантного образа',
        details: 'Бесшовная конструкция, нюдовый оттенок, дышащие ткани',
        occasion: 'Незаметен под облегающим платьем, дарит уверенность',
      },
    ],
  },
  {
    id: 3,
    title: 'Комфорт без компромиссов',
    subtitle: 'То, что вы чувствуете, но не видите',
    description: 'Элегантная ночная сорочка Caroline Home Fashion из премиального турецкого трикотажа с изящным кружевом и антибактериальными свойствами.',
    image: nightgownImage,
    mood: 'Спокойное утро',
    items: [
      {
        name: 'Ночная сорочка Caroline Home Fashion',
        description: 'Элегантная модель C-2014 от Vetex Textile',
        details: '83% полиамид, 17% эластан. Турецкое качество, изящная кружевная отделка ручной работы, антибактериальная обработка',
        occasion: 'Идеальная посадка и ощущение абсолютного комфорта для домашнего отдыха',
      },
      {
        name: 'Домашний халат',
        description: 'Мягкий халат из натуральных тканей',
        details: 'Хлопковый велюр, удобный запах, глубокие карманы, приятная текстура',
        occasion: 'Для ленивого утра с кофе или уютного вечера с книгой',
      },
      {
        name: 'Комплект домашней одежды',
        description: 'Практичная основа для дома',
        details: 'Натуральные дышащие ткани, эластичный состав, износостойкое качество',
        occasion: 'Комфорт и элегантность для повседневных домашних дел',
      },
      {
        name: 'Мягкие тапочки',
        description: 'Завершающий штрих домашнего образа',
        details: 'Мягкая подошва, удобная посадка, приятный материал',
        occasion: 'Для комфорта ваших ног с утра до вечера',
      },
    ],
  },
];

export function SeasonalInspiration() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedSeason, setSelectedSeason] = useState<typeof seasons[0] | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSeason(null);
      }
    };

    if (selectedSeason) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedSeason]);

  return (
    <section 
      id="seasonal-inspiration"
      className="relative py-12 md:py-20 overflow-hidden"
      style={{ backgroundColor: '#F5F0E6' }}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div className="absolute top-10 left-10">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#5C2222" strokeWidth="0.5" fill="none" />
            <circle cx="50" cy="50" r="30" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
          </svg>
        </div>
        <div className="absolute bottom-10 right-10">
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#5C2222" strokeWidth="0.5" fill="none" />
            <circle cx="50" cy="50" r="30" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="mb-3 md:mb-4 text-2xl md:text-4xl">Вдохновение по сезонам</h2>
          <div className="w-24 md:w-32 h-px bg-[#D4AF37] mx-auto mb-3 md:mb-4"></div>
          <p 
            className="max-w-2xl mx-auto font-['Cormorant_Garamond'] italic text-base md:text-lg"
            style={{ color: '#5C2222', lineHeight: '1.6' }}
          >
            Каждый образ рассказывает историю. Найдите свою.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {seasons.map((season) => (
            <div
              key={season.id}
              className="group relative cursor-pointer flex flex-col h-full"
              onMouseEnter={() => setHoveredId(season.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedSeason(season)}
            >
              {/* Image container */}
              <div className="relative h-[400px] md:h-[600px] overflow-hidden rounded-lg mb-4 md:mb-5 flex-shrink-0">
                {/* Click hint overlay */}
                <div 
                  className={`absolute inset-0 z-10 flex items-center justify-center bg-[#5C2222]/40 backdrop-blur-sm ${
                    hoveredId === season.id ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    transition: 'opacity 600ms cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <div className="text-center">
                    <div className="mb-2">
                      <svg width="48" height="48" viewBox="0 0 48 48" className="mx-auto">
                        <circle cx="24" cy="24" r="20" stroke="#D4AF37" strokeWidth="2" fill="none" />
                        <path d="M24 16 L24 32 M16 24 L32 24" stroke="#D4AF37" strokeWidth="2" />
                      </svg>
                    </div>
                    <p className="text-white" style={{ fontSize: '16px' }}>Узнать подробности</p>
                  </div>
                </div>
                <ImageWithFallback
                  src={season.image}
                  alt={season.title}
                  data-custom-transition="true"
                  className="w-full h-full object-cover"
                  style={
                    season.id === 2 
                      ? { 
                          objectPosition: '50% 0%', 
                          transform: `scale(1.35) translateY(-8%)${hoveredId === season.id ? ' scale(1.05)' : ''}`,
                          transition: 'transform 800ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                        } 
                      : { 
                          transform: hoveredId === season.id ? 'scale(1.05)' : 'scale(1)',
                          transition: 'transform 800ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                        }
                  }
                  loading="lazy"
                />

                {/* Logo watermark */}
                <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />
                
                {/* Overlay with mood */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent ${
                    hoveredId === season.id ? 'opacity-100' : 'opacity-80'
                  }`}
                  data-custom-transition="true"
                  style={{
                    transition: 'opacity 600ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                  }}
                >
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p 
                      className="font-['Cormorant_Garamond'] italic text-white/90 mb-2"
                      style={{ fontSize: '16px' }}
                    >
                      {season.mood}
                    </p>
                  </div>
                </div>

                {/* Decorative corner element */}
                <div className="absolute top-4 right-4 opacity-20">
                  <svg width="40" height="40" viewBox="0 0 40 40">
                    <path
                      d="M20 5 L25 15 L35 20 L25 25 L20 35 L15 25 L5 20 L15 15 Z"
                      fill="#D4AF37"
                    />
                  </svg>
                </div>
              </div>

              {/* Text content */}
              <div className="space-y-3 flex flex-col flex-grow">
                <h3 
                  className=""
                  style={{ 
                    color: hoveredId === season.id ? '#D4AF37' : '#5C2222',
                    transition: 'color 600ms cubic-bezier(0.4, 0, 0.2, 1)',
                    fontSize: '24px',
                  }}
                >
                  {season.title}
                </h3>
                <p 
                  className="font-['Cormorant_Garamond'] italic"
                  style={{ fontSize: '16px', color: '#5C2222' }}
                >
                  {season.subtitle}
                </p>
                <p style={{ fontSize: '15px', color: '#5C2222', lineHeight: '1.7' }}>
                  {season.description}
                </p>

                {/* Decorative line */}
                <div className="pt-4 mt-auto">
                  <div 
                    className="h-px bg-[#D4AF37]"
                    data-custom-transition="true"
                    style={{ 
                      width: hoveredId === season.id ? '100%' : '60px',
                      transition: 'width 800ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative flower accents */}
      <div className="absolute top-6 left-6 opacity-10" aria-hidden="true">
        <svg width="70" height="42" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>
      <div className="absolute bottom-6 right-6 opacity-10 rotate-180" aria-hidden="true">
        <svg width="70" height="42" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#5C2222" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(92, 34, 34, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(92, 34, 34, 0.8)" />
        </svg>
      </div>

      {/* Modal */}
      {selectedSeason && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-2 md:p-4"
          onClick={() => setSelectedSeason(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn"></div>

          {/* Modal content */}
          <div 
            className="relative bg-[#F5F0E6] rounded-lg shadow-2xl max-w-4xl w-full max-h-[95vh] md:max-h-[90vh] overflow-y-auto animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with image */}
            <div className="relative h-48 md:h-80 overflow-hidden rounded-t-lg">
              <ImageWithFallback
                src={selectedSeason.image}
                alt={selectedSeason.title}
                className="w-full h-full object-cover"
              />
              
              {/* Logo watermark */}
              <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 md:p-8">
                <p 
                  className="font-['Cormorant_Garamond'] italic text-[#D4AF37] mb-1 md:mb-2 text-sm md:text-base"
                >
                  {selectedSeason.mood}
                </p>
                <h3 className="text-white mb-1 md:mb-2 text-xl md:text-3xl">
                  {selectedSeason.title}
                </h3>
                <p 
                  className="font-['Cormorant_Garamond'] italic text-white/90 text-sm md:text-lg"
                >
                  {selectedSeason.subtitle}
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedSeason(null)}
                data-custom-transition="true"
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                style={{
                  transition: 'background-color 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                }}
                aria-label="Закрыть"
              >
                <svg width="20" height="20" viewBox="0 0 20 20">
                  <path d="M15 5 L5 15 M5 5 L15 15" stroke="#5C2222" strokeWidth="2" />
                </svg>
              </button>

              {/* Decorative corner */}
              <div className="absolute bottom-4 left-4 opacity-30">
                <svg width="50" height="50" viewBox="0 0 50 50">
                  <path d="M25 5 L30 20 L45 25 L30 30 L25 45 L20 30 L5 25 L20 20 Z" fill="#D4AF37" />
                </svg>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 md:p-8">
              <div className="mb-6 md:mb-8">
                <h4 
                  className="mb-2 md:mb-3 text-lg md:text-xl"
                  style={{ color: '#5C2222' }}
                >
                  Товары в этом образе
                </h4>
                <div className="w-24 h-px bg-[#D4AF37] mb-4 md:mb-6"></div>
                <p 
                  className="font-['Cormorant_Garamond'] italic text-sm md:text-base"
                  style={{ color: '#5C2222', lineHeight: '1.7' }}
                >
                  {selectedSeason.description}
                </p>
              </div>

              {/* Items grid */}
              <div className="grid grid-cols-1 gap-4 md:gap-6">
                {selectedSeason.items.map((item, index) => (
                  <div 
                    key={index}
                    data-custom-transition="true"
                    className="bg-white/50 backdrop-blur-sm p-4 md:p-6 rounded-lg border border-[#D4AF37]/20 hover:border-[#D4AF37]/50"
                    style={{
                      transition: 'all 600ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                    }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-sm md:text-base" style={{ color: '#5C2222' }}>
                          {index + 1}
                        </span>
                      </div>
                      <div>
                        <h5 
                          className="mb-1 text-base md:text-lg"
                          style={{ color: '#5C2222' }}
                        >
                          {item.name}
                        </h5>
                        <p 
                          className="font-['Cormorant_Garamond'] italic text-sm md:text-base"
                          style={{ color: '#5C2222', opacity: 0.8 }}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pl-0 md:pl-13">
                      <div>
                        <p 
                          className="mb-1 text-xs md:text-sm"
                          style={{ color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '0.5px' }}
                        >
                          Материалы и детали
                        </p>
                        <p className="text-sm md:text-base" style={{ color: '#5C2222', lineHeight: '1.6' }}>
                          {item.details}
                        </p>
                      </div>

                      <div>
                        <p 
                          className="mb-1 text-xs md:text-sm"
                          style={{ color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '0.5px' }}
                        >
                          Для чего
                        </p>
                        <p 
                          className="font-['Cormorant_Garamond'] italic text-sm md:text-base"
                          style={{ color: '#5C2222', lineHeight: '1.6' }}
                        >
                          {item.occasion}
                        </p>
                      </div>
                    </div>

                    {/* Decorative line */}
                    <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-[#D4AF37]/20">
                      <div className="h-px bg-[#D4AF37] w-12 md:w-16"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom note */}
              <div className="mt-6 md:mt-8 pt-4 md:pt-6 border-t border-[#D4AF37]/30 text-center">
                <p 
                  className="font-['Cormorant_Garamond'] italic text-sm md:text-base"
                  style={{ color: '#5C2222', lineHeight: '1.7' }}
                >
                  Посетите наш магазин, чтобы увидеть эти изделия и подобрать свой идеальный образ
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 400ms cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-slideUp {
          animation: slideUp 500ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </section>
  );
}
