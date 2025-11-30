import { ImageWithFallback } from './figma/ImageWithFallback';
import storefrontImage from 'figma:asset/15f75e98770a1f1829c4c162124c948461da8472.png';

export function Contacts() {
  return (
    <section id="contacts" className="py-12 md:py-20 px-4 bg-white relative z-10">
      {/* Decorative flower accents */}
      <div className="absolute top-6 left-6 opacity-10" aria-hidden="true">
        <svg width="60" height="36" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>
      <div className="absolute bottom-6 right-6 opacity-10 rotate-180" aria-hidden="true">
        <svg width="60" height="36" viewBox="0 0 50 30">
          <ellipse cx="25" cy="15" rx="10" ry="15" fill="#D4AF37" />
          <ellipse cx="15" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
          <ellipse cx="35" cy="15" rx="7.5" ry="12.5" fill="rgba(212, 175, 55, 0.8)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="mb-4 md:mb-6 text-2xl md:text-4xl">Контакты</h2>
          <div className="w-32 h-px bg-[#D4AF37] mx-auto"></div>
          <p className="mt-4 md:mt-6 font-['Cormorant_Garamond'] italic max-w-2xl mx-auto text-base md:text-xl" style={{ color: '#5C2222', lineHeight: '1.6' }}>
            Будем рады видеть вас в нашем магазине
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
          {/* Map */}
          <div className="space-y-6 md:space-y-8">
            <div className="h-[250px] md:h-[350px] bg-gray-200 rounded-lg overflow-hidden relative shadow-lg">
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=65.261177%2C55.462324&z=17&l=map&pt=65.261177,55.462324,pm2rdm"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Карта с местоположением магазина Элегия"
                aria-label="Интерактивная карта Яндекс показывающая расположение магазина Элегия по адресу 3-й микрорайон, 35, 1 этаж, Курган"
              ></iframe>
            </div>

            <div className="space-y-4 md:space-y-6 bg-[#F5F0E6] p-5 md:p-8 rounded-lg">
              <div className="pb-4 md:pb-5 border-b border-[#D4AF37]/30">
                <h3 className="mb-2 md:mb-3 text-lg md:text-xl" style={{ color: '#5C2222' }}>Адрес</h3>
                <p className="text-sm md:text-base" style={{ lineHeight: '1.7' }}>
                  3-й микрорайон, 35, 1 этаж
                </p>
                <p className="text-sm md:text-base" style={{ color: '#666666', lineHeight: '1.7' }}>
                  3-й м-н, Заозёрный район, Курган, 640023
                </p>
              </div>

              <div className="pb-4 md:pb-5 border-b border-[#D4AF37]/30">
                <h3 className="mb-2 md:mb-3 text-lg md:text-xl" style={{ color: '#5C2222' }}>Время работы</h3>
                <p className="text-sm md:text-base" style={{ lineHeight: '1.7' }}>
                  Пн – Пт: 09:30 – 19:30
                </p>
                <p className="text-sm md:text-base" style={{ lineHeight: '1.7' }}>
                  Суббота: 09:30 – 18:30
                </p>
                <p className="text-sm md:text-base" style={{ lineHeight: '1.7' }}>
                  Воскресенье: 09:30 – 17:30
                </p>
              </div>

              <div>
                <h3 className="mb-2 md:mb-3 text-lg md:text-xl" style={{ color: '#5C2222' }}>Телефон</h3>
                <a 
                  href="tel:+79195669268" 
                  data-custom-transition="true"
                  className="inline-block hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-lg px-3 py-2 text-base md:text-lg"
                  style={{ 
                    fontWeight: 600, 
                    color: '#D4AF37',
                    transition: 'opacity 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                  }}
                  aria-label="Позвонить по номеру +7-919-566-92-68"
                >
                  +7-919-566-92-68
                </a>
              </div>
            </div>
          </div>

          {/* Storefront image */}
          <div className="flex flex-col justify-center">
            <div className="relative h-[300px] md:h-[500px] rounded-lg overflow-hidden shadow-xl">
              <img
                src={storefrontImage}
                alt="Фасад магазина Элегия - элегантный магазин женской одежды и белья"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
            </div>
            <p 
              className="text-center mt-6 md:mt-8 font-['Cormorant_Garamond'] italic text-lg md:text-2xl"
              style={{ color: '#D4AF37', lineHeight: '1.5' }}
            >
              Мы ждём вас!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}