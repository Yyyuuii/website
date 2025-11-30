import { Logo } from './Logo';
import svgPaths from "../imports/svg-5wegfn15li";
import { memo } from 'react';

function FooterComponent() {
  return (
    <footer className="bg-[#5C2222] border-t-2 relative z-10" style={{ borderColor: '#D4AF37' }} role="contentinfo">
      <div className="container mx-auto px-4 md:px-10 py-8 md:py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 md:gap-8">
          {/* Logo */}
          <div className="flex-shrink-0 self-center md:self-start">
            <div className="flex items-center gap-1">
              <span 
                className="font-['Great_Vibes'] text-4xl md:text-5xl"
                style={{ 
                  fontWeight: 400,
                  color: '#F5F0E6',
                  letterSpacing: '0.01em',
                  marginLeft: '-8px'
                }}
              >
                Элегия
              </span>
              <div style={{ width: 60, height: 60, flexShrink: 0, overflow: 'visible', marginLeft: '-6px' }} className="md:w-20 md:h-20 md:-ml-2">
                <svg 
                  width="100%" 
                  height="100%" 
                  viewBox="50 0 828 1120" 
                  fill="none" 
                  preserveAspectRatio="xMidYMid meet"
                  style={{ display: 'block' }}
                >
                  <g>
                    <path 
                      clipRule="evenodd" 
                      d={svgPaths.p1fdbec00} 
                      fill="#D4AF37" 
                      fillOpacity="0.25" 
                      fillRule="evenodd" 
                    />
                    <path 
                      clipRule="evenodd" 
                      d={svgPaths.p1e8d3f00} 
                      fill="#D4AF37" 
                      fillOpacity="0.85" 
                      fillRule="evenodd" 
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Copyright text */}
          <p 
            className="text-center flex-1 font-['Cormorant_Garamond'] text-sm md:text-base"
            style={{ 
              color: '#F5F0E6',
              lineHeight: '1.7',
            }}
          >
            © 2025 Элегия. Женская одежда и белье для тех, кто знает, что такое стиль
          </p>

          {/* Social media icons */}
          <div className="flex items-center gap-4 md:gap-6">
            <a 
              href="https://vk.com/id1026622845" 
              target="_blank" 
              rel="noopener noreferrer"
              data-custom-transition="true"
              className="hover:scale-110 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-lg p-2"
              style={{
                transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
              }}
              aria-label="Посетите нашу страницу ВКонтакте"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-7 md:h-7">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16.93 13.9C17.47 14.42 18.03 14.91 18.46 15.54C18.64 15.8 18.81 16.07 18.91 16.38C19.05 16.84 18.82 17.34 18.41 17.36L16.34 17.36C15.79 17.41 15.33 17.17 14.95 16.78C14.65 16.47 14.38 16.14 14.1 15.81C13.97 15.66 13.84 15.52 13.67 15.41C13.33 15.19 13.04 15.27 12.84 15.63C12.64 16 12.6 16.41 12.58 16.82C12.55 17.4 12.38 17.54 11.79 17.56C10.55 17.6 9.39 17.39 8.32 16.68C7.37 16.06 6.64 15.23 6.02 14.27C4.81 12.38 3.89 10.35 3.06 8.28C2.85 7.76 3.01 7.48 3.58 7.47C4.44 7.46 5.3 7.46 6.17 7.47C6.54 7.47 6.77 7.68 6.92 8.03C7.35 9.05 7.88 10.01 8.54 10.91C8.72 11.15 8.9 11.39 9.17 11.55C9.47 11.73 9.7 11.66 9.86 11.33C9.96 11.12 10 10.89 10.03 10.66C10.12 9.92 10.13 9.18 10 8.45C9.93 7.99 9.64 7.7 9.18 7.63C9 7.6 9.03 7.53 9.12 7.42C9.29 7.22 9.44 7.1 9.76 7.1L12.17 7.1C12.6 7.19 12.7 7.38 12.76 7.82L12.77 10.77C12.76 10.94 12.85 11.47 13.16 11.59C13.41 11.67 13.59 11.46 13.75 11.29C14.47 10.51 14.97 9.58 15.4 8.61C15.58 8.21 15.73 7.8 15.87 7.39C16 7.08 16.21 6.94 16.56 6.95L18.84 6.95C18.92 6.95 19.01 6.95 19.09 6.97C19.55 7.06 19.68 7.28 19.54 7.73C19.32 8.44 18.89 9.03 18.48 9.63C18.03 10.28 17.55 10.91 17.1 11.56C16.69 12.16 16.72 12.47 17.21 13.02C17.41 13.24 17.66 13.42 16.93 13.9Z" fill="#D4AF37"/>
              </svg>
            </a>
            <a 
              href="https://wa.me/79195669268" 
              target="_blank" 
              rel="noopener noreferrer"
              data-custom-transition="true"
              className="hover:scale-110 hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-lg p-2"
              style={{
                transition: 'all 400ms cubic-bezier(0.25, 0.1, 0.25, 1)'
              }}
              aria-label="Напишите нам в WhatsApp"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="md:w-7 md:h-7">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" fill="#D4AF37"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export const Footer = memo(FooterComponent);