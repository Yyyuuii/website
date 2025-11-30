import svgPaths from "../imports/svg-5wegfn15li";

export function ElegiaLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`${className}`} style={{ width: '40px', height: '40px', flexShrink: 0, overflow: 'visible' }}>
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
  );
}
