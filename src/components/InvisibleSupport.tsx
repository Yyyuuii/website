import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import lingerieImage from 'figma:asset/f0e96a2fce5e11bc1d7473187462d5dc72d7ec08.png';
import { ElegiaLogo } from './ElegiaLogo';

export function InvisibleSupport() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section 
      className="relative py-12 md:py-24 overflow-hidden"
      style={{ backgroundColor: '#F5F0E6' }}
    >
      {/* Subtle animated background */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 30% 40%, rgba(212, 175, 55, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(92, 34, 34, 0.2) 0%, transparent 50%)
            `,
            animation: 'breathe 6s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image side */}
          <div 
            className="relative order-2 lg:order-1"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative h-[350px] md:h-[600px] overflow-hidden rounded-lg">
              <img
                src={lingerieImage}
                alt="Нижнее белье"
                className={`w-full h-full object-cover ${
                  isHovered ? 'scale-105' : 'scale-100'
                }`}
                data-custom-transition="true"
                style={{
                  transition: 'transform 800ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                }}
                loading="lazy"
              />
              
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10"></div>

              {/* Logo watermark */}
              <ElegiaLogo className="absolute bottom-4 right-4 opacity-60 z-10" />

              {/* Decorative corner elements */}
              <div className="absolute top-6 left-6 opacity-30">
                <svg width="60" height="60" viewBox="0 0 60 60">
                  <circle cx="30" cy="30" r="25" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
                  <circle cx="30" cy="30" r="15" stroke="#D4AF37" strokeWidth="0.5" fill="none" />
                </svg>
              </div>
              <div className="absolute bottom-6 right-6 opacity-30">
                <svg width="60" height="60" viewBox="0 0 60 60">
                  <circle cx="30" cy="30" r="25" stroke="#5C2222" strokeWidth="0.5" fill="none" />
                  <circle cx="30" cy="30" r="15" stroke="#5C2222" strokeWidth="0.5" fill="none" />
                </svg>
              </div>
            </div>

            {/* Decorative fabric texture indicator */}
            <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
              <p 
                className="font-['Cormorant_Garamond'] italic text-[#5C2222]"
                style={{ fontSize: '14px' }}
              >
                Премиум-коллекция
              </p>
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-4 md:space-y-6 order-1 lg:order-2">
            <div>
              <p 
                className="font-['Cormorant_Garamond'] italic text-[#D4AF37] mb-2 md:mb-3 text-sm md:text-base"
              >
                Невидимая поддержка
              </p>
              <h2 className="mb-3 md:mb-4 text-2xl md:text-4xl">То, что вы чувствуете,<br />но не видите</h2>
              <div className="w-20 md:w-24 h-px bg-[#D4AF37] mb-4 md:mb-6"></div>
            </div>

            <p 
              className="font-['Cormorant_Garamond'] italic text-base md:text-xl"
              style={{ color: '#5C2222', lineHeight: '1.7' }}
            >
              Нижнее белье из натуральных тканей — это основа уверенности и комфорта. То, что невидимо, но ощущается каждый день.
            </p>

            <div className="space-y-3 md:space-y-4 pl-4 md:pl-6 border-l-2 border-[#D4AF37]">
              <p className="text-sm md:text-base" style={{ color: '#5C2222', lineHeight: '1.8' }}>
                Бюстгальтеры без косточек из хлопка премиум-класса с дышащими чашечками и широкими бретелями. 
                Мягкая поддержка, которая дарит комфорт от утра до вечера.
              </p>
              
              <p className="text-sm md:text-base" style={{ color: '#5C2222', lineHeight: '1.8' }}>
                Трусики-слипы с бесшовной технологией и высокой посадкой. Эластичный хлопок не врезается в кожу 
                и остается незаметным под любой одеждой.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 pt-4 md:pt-6">
              <div className="bg-white/50 backdrop-blur-sm p-4 md:p-5 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 16 16" className="md:w-4 md:h-4">
                      <path d="M8 2 L10 6 L14 7 L10 8 L8 12 L6 8 L2 7 L6 6 Z" fill="#D4AF37" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base" style={{ color: '#5C2222' }}>Натуральный хлопок</h4>
                </div>
                <p className="text-xs md:text-sm" style={{ color: '#5C2222', opacity: 0.8 }}>
                  Премиум-качество для нежной кожи
                </p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-4 md:p-5 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 16 16" className="md:w-4 md:h-4">
                      <circle cx="8" cy="8" r="6" stroke="#D4AF37" strokeWidth="1" fill="none" />
                      <circle cx="8" cy="8" r="2" fill="#D4AF37" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base" style={{ color: '#5C2222' }}>Бесшовная технология</h4>
                </div>
                <p className="text-xs md:text-sm" style={{ color: '#5C2222', opacity: 0.8 }}>
                  Невидимо под одеждой
                </p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-4 md:p-5 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 16 16" className="md:w-4 md:h-4">
                      <path d="M8 1 L8 15 M3 8 L13 8" stroke="#D4AF37" strokeWidth="1" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base" style={{ color: '#5C2222' }}>Мягкая поддержка</h4>
                </div>
                <p className="text-xs md:text-sm" style={{ color: '#5C2222', opacity: 0.8 }}>
                  Без косточек, с широкими бретелями
                </p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm p-4 md:p-5 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center flex-shrink-0">
                    <svg width="14" height="14" viewBox="0 0 16 16" className="md:w-4 md:h-4">
                      <path d="M8 3 Q11 5, 11 8 Q11 11, 8 13 Q5 11, 5 8 Q5 5, 8 3" fill="#D4AF37" />
                    </svg>
                  </div>
                  <h4 className="text-sm md:text-base" style={{ color: '#5C2222' }}>Идеальная посадка</h4>
                </div>
                <p className="text-xs md:text-sm" style={{ color: '#5C2222', opacity: 0.8 }}>
                  Эластичная ткань для комфорта
                </p>
              </div>
            </div>

            {/* Quote */}
            <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-[#D4AF37]/30">
              <p 
                className="font-['Cormorant_Garamond'] italic text-center text-sm md:text-base px-2"
                style={{ color: '#5C2222', lineHeight: '1.7' }}
              >
                «Уверенность начинается с того, что касается вашей кожи первым»
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative flower accents */}
      <div className="absolute top-6 right-6 opacity-8" aria-hidden="true">
        <svg width="70" height="42" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>

      <style>{`
        @keyframes breathe {
          0%, 100% { opacity: 0.05; }
          50% { opacity: 0.08; }
        }
      `}</style>
    </section>
  );
}
