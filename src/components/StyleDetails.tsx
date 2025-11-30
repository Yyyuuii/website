import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import handbagImage from 'figma:asset/a4e149dc99f9698c3257f0fd6ead9f6a7c6f83e8.png';
import hatImage from 'figma:asset/cd867911da271777dce6d37679f9afdc5af915a5.png';
import glovesImage from 'figma:asset/9b998a2071eb16cbe0958298cda41ffddb5785a2.png';
import { ElegiaLogo } from './ElegiaLogo';

const accessories = [
  {
    id: 1,
    name: 'Сумка',
    description: 'Ваш спутник для всего',
    detail: 'Натуральная кожа, ручная отделка',
    image: handbagImage,
    context: 'От утренней встречи до вечерней прогулки',
  },
  {
    id: 2,
    name: 'Шапка',
    description: 'Создана для прогулок под первым снегом',
    detail: 'Шерсть мериноса, тонкая вязка',
    image: hatImage,
    context: 'Тепло, которое не скрывает ваш стиль',
  },
  {
    id: 3,
    name: 'Перчатки',
    description: 'Нежность в каждом прикосновении',
    detail: 'Кашемир с подкладкой из шёлка',
    image: glovesImage,
    context: 'Элегантность в деталях',
  },
];

export function StyleDetails() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section 
      className="relative py-12 md:py-20"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="mb-3 md:mb-4 text-2xl md:text-4xl">Детали, которые говорят</h2>
          <div className="w-24 md:w-32 h-px bg-[#D4AF37] mx-auto mb-3 md:mb-4"></div>
          <p 
            className="max-w-2xl mx-auto font-['Cormorant_Garamond'] italic text-base md:text-lg"
            style={{ color: '#5C2222', lineHeight: '1.6' }}
          >
            Аксессуары как продолжение вас
          </p>
        </div>

        {/* Desktop: Large feature layout */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-6 mb-12">
          {/* Large left item */}
          <div 
            className="relative row-span-2"
            onMouseEnter={() => setHoveredId(accessories[0].id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="relative h-full min-h-[700px] overflow-hidden rounded-lg">
              <img
                src={accessories[0].image}
                alt={accessories[0].name}
                className={`w-full h-full object-cover ${
                  hoveredId === accessories[0].id ? 'scale-105' : 'scale-100'
                }`}
                data-custom-transition="true"
                style={{
                  transition: 'transform 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                }}
                loading="lazy"
              />

              {/* Logo watermark */}
              <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />
              
              {/* Text overlay */}
              <div 
                className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 ${
                  hoveredId === accessories[0].id ? 'opacity-100' : 'opacity-90'
                }`}
                data-custom-transition="true"
                style={{
                  transition: 'opacity 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <p 
                  className="font-['Cormorant_Garamond'] italic text-[#D4AF37] mb-2"
                  style={{ fontSize: '16px' }}
                >
                  {accessories[0].context}
                </p>
                <h3 className="text-white mb-3" style={{ fontSize: '32px' }}>
                  {accessories[0].description}
                </h3>
                <p className="text-white/80" style={{ fontSize: '15px' }}>
                  {accessories[0].detail}
                </p>
                
                {/* Decorative line */}
                <div className="mt-6">
                  <div 
                    className="h-px bg-[#D4AF37]"
                    data-custom-transition="true"
                    style={{ 
                      width: hoveredId === accessories[0].id ? '120px' : '60px',
                      transition: 'width 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right items */}
          {accessories.slice(1).map((item) => (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  data-custom-transition="true"
                  className={`w-full h-full object-cover ${
                    hoveredId === item.id ? 'scale-105' : 'scale-100'
                  }`}
                  style={{
                    transition: 'transform 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  loading="lazy"
                />

                {/* Logo watermark */}
                <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />
                
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 ${
                    hoveredId === item.id ? 'opacity-100' : 'opacity-90'
                  }`}
                  data-custom-transition="true"
                  style={{
                    transition: 'opacity 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <p 
                    className="font-['Cormorant_Garamond'] italic text-[#D4AF37] mb-2"
                    style={{ fontSize: '14px' }}
                  >
                    {item.context}
                  </p>
                  <h3 className="text-white mb-2" style={{ fontSize: '24px' }}>
                    {item.description}
                  </h3>
                  <p className="text-white/80" style={{ fontSize: '14px' }}>
                    {item.detail}
                  </p>
                  
                  <div className="mt-4">
                    <div 
                      className="h-px bg-[#D4AF37]"
                      data-custom-transition="true"
                      style={{ 
                        width: hoveredId === item.id ? '80px' : '40px',
                        transition: 'width 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile & Tablet: Vertical stack */}
        <div className="lg:hidden space-y-6 md:space-y-8">
          {accessories.map((item) => (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-[350px] md:h-[500px] overflow-hidden rounded-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  data-custom-transition="true"
                  className={`w-full h-full object-cover ${
                    hoveredId === item.id ? 'scale-105' : 'scale-100'
                  }`}
                  style={{
                    transition: 'transform 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  loading="lazy"
                />

                {/* Logo watermark */}
                <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 md:p-6">
                  <p 
                    className="font-['Cormorant_Garamond'] italic text-[#D4AF37] mb-1 md:mb-2 text-sm md:text-base"
                  >
                    {item.context}
                  </p>
                  <h3 className="text-white mb-2 md:mb-3 text-xl md:text-2xl">
                    {item.description}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base">
                    {item.detail}
                  </p>
                  
                  <div className="mt-4 md:mt-5">
                    <div 
                      className="h-px bg-[#D4AF37]"
                      data-custom-transition="true"
                      style={{ 
                        width: hoveredId === item.id ? '100px' : '50px',
                        transition: 'width 1200ms cubic-bezier(0.4, 0, 0.2, 1)'
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom inspirational text */}
        <div className="mt-10 md:mt-16 text-center max-w-3xl mx-auto">
          <p 
            className="font-['Cormorant_Garamond'] italic border-t border-b border-[#D4AF37]/30 py-4 md:py-6 text-base md:text-lg px-4"
            style={{ color: '#5C2222', lineHeight: '1.7' }}
          >
            Каждый аксессуар создаёт настроение. Выберите то, что говорит о вас без слов.
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 opacity-5" aria-hidden="true">
        <svg width="150" height="150" viewBox="0 0 150 150">
          <path
            d="M75 15 L85 55 L125 65 L85 75 L75 115 L65 75 L25 65 L65 55 Z"
            fill="#D4AF37"
          />
          <circle cx="75" cy="75" r="50" stroke="#5C2222" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </section>
  );
}
