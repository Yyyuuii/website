const vacancies = [
  {
    id: 1,
    title: 'Продавец-консультант',
    requirements: [
      'Опыт работы от 1 года',
      'График: 2/2',
    ],
    contact: {
      type: 'whatsapp',
      value: '+7-919-566-92-68',
      link: 'https://wa.me/79195669268'
    },
  },
];

export function Vacancies() {
  return (
    <section id="vacancies" className="py-12 md:py-20 px-4 bg-[#F5F0E6] relative">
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

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="mb-4 md:mb-6 text-2xl md:text-4xl">Вакансии</h2>
          <div className="w-32 h-px bg-[#D4AF37] mx-auto"></div>
          <p className="mt-4 md:mt-6 font-['Cormorant_Garamond'] italic max-w-2xl mx-auto text-base md:text-xl" style={{ color: '#5C2222', lineHeight: '1.6' }}>
            Присоединяйтесь к нашей команде профессионалов
          </p>
        </div>

        <div className="flex justify-center">
          {vacancies.map((vacancy) => (
            <div
              key={vacancy.id}
              className="bg-white/90 backdrop-blur-sm p-6 md:p-10 rounded-lg shadow-lg border-t-4 max-w-lg w-full"
              style={{ borderColor: '#D4AF37' }}
            >
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="md:w-7 md:h-7">
                  <path d="M20 7h-4V5c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zM10 5h4v2h-4V5z" fill="#D4AF37"/>
                </svg>
                <h3 className="text-lg md:text-xl" style={{ color: '#5C2222' }}>{vacancy.title}</h3>
              </div>

              <div className="mb-6 md:mb-8">
                <p className="mb-3 md:mb-4 text-base md:text-lg" style={{ fontWeight: 600, color: '#5C2222' }}>
                  Требования:
                </p>
                <ul className="space-y-2 md:space-y-3">
                  {vacancy.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2 md:gap-3 text-sm md:text-base" style={{ color: '#666666', lineHeight: '1.6' }}>
                      <span className="text-base md:text-lg" style={{ color: '#D4AF37' }}>✦</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 md:pt-6 border-t border-[#D4AF37]/30">
                <a 
                  href={vacancy.contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-custom-transition="true"
                  className="flex items-center gap-3 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-lg p-2 md:p-3 text-sm md:text-base"
                  style={{ 
                    color: '#5C2222',
                    transition: 'opacity 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
                  }}
                  aria-label={`Написать в WhatsApp по номеру ${vacancy.contact.value} для обсуждения вакансии ${vacancy.title}`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-6 md:h-6">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" fill="#D4AF37"/>
                  </svg>
                  <div>
                    <span className="block text-xs md:text-sm" style={{ color: '#999999' }}>Написать в WhatsApp:</span>
                    <span className="block text-sm md:text-base" style={{ fontWeight: 600, color: '#D4AF37' }}>{vacancy.contact.value}</span>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}