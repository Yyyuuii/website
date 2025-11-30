import { memo } from 'react';

function AboutStoreComponent() {
  return (
    <section 
      id="about" 
      className="relative py-12 md:py-20 flex items-center justify-center"
      style={{
        backgroundColor: '#F5F0E6',
      }}
    >
      <div className="absolute inset-0 bg-black/10 overflow-visible" aria-hidden="true">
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
      
      <div className="relative z-10 w-[90%] md:w-[75%] lg:w-[65%] bg-white/90 backdrop-blur-sm p-5 md:p-12 lg:p-16 rounded-lg shadow-xl">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center mb-3 md:mb-6 text-2xl md:text-4xl">О магазине</h2>
          <div className="w-24 md:w-32 h-px bg-[#D4AF37] mx-auto mb-5 md:mb-10"></div>
          
          <div className="space-y-4 md:space-y-8">
            <p className="font-['Cormorant_Garamond'] italic text-center text-base md:text-xl" style={{ color: '#5C2222', lineHeight: '1.5' }}>
              «Элегия» — пространство, где начинается ваша история совершенства.
            </p>
            
            <p className="text-left pl-3 md:pl-8 border-l-2 border-[#D4AF37] text-sm md:text-base" style={{ lineHeight: '1.7' }}>
              С 2014 года мы создаём для вас коллекции, в которых каждая деталь продумана с заботой. Мы верим, что настоящая элегантность — это когда вы чувствуете себя уверенно и комфортно в каждом мгновении.
            </p>

            <p className="text-left pl-3 md:pl-8 text-sm md:text-base" style={{ lineHeight: '1.7', marginTop: '1rem' }}>
              В нашем магазине вы найдёте одежду и бельё премиального качества из натуральных тканей.
            </p>

            <ul className="space-y-2 md:space-y-5 pl-3 md:pl-8 text-sm md:text-base">
              <li className="flex items-start gap-2 md:gap-3">
                <span className="text-base md:text-lg" style={{ color: '#D4AF37' }}>✦</span>
                <span style={{ lineHeight: '1.6' }}>Подчёркивают вашу естественную женственность</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <span className="text-base md:text-lg" style={{ color: '#D4AF37' }}>✦</span>
                <span style={{ lineHeight: '1.6' }}>Премиальные натуральные ткани</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <span className="text-base md:text-lg" style={{ color: '#D4AF37' }}>✦</span>
                <span style={{ lineHeight: '1.6' }}>Безупречное качество пошива</span>
              </li>
              <li className="flex items-start gap-2 md:gap-3">
                <span className="text-base md:text-lg" style={{ color: '#D4AF37' }}>✦</span>
                <span style={{ lineHeight: '1.6' }}>Роскошь в повседневной жизни</span>
              </li>
            </ul>

            <div className="text-center mt-5 md:mt-10 pt-4 md:pt-8 border-t border-[#D4AF37]/30">
              <p className="font-['Cormorant_Garamond'] italic text-sm md:text-base" style={{ color: '#5C2222', lineHeight: '1.6' }}>
                Мы будем рады видеть вас в нашем магазине и помочь подобрать то, что подчеркнёт вашу неповторимость.
              </p>
            </div>
          </div>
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
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>
    </section>
  );
}

export const AboutStore = memo(AboutStoreComponent);
