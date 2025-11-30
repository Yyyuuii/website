import svgPaths from "../imports/svg-5wegfn15li";

export function Logo({ size = 'medium' }: { size?: 'small' | 'medium' | 'large' }) {
  const textSize = size === 'small' ? '36px' : size === 'large' ? '56px' : '46px';
  const iconSize = size === 'small' ? 48 : size === 'large' ? 80 : 60;

  return (
    <div className="flex items-center gap-1">
      <span 
        className="font-['Great_Vibes']"
        style={{ 
          fontSize: textSize, 
          fontWeight: 400,
          color: '#5C2222',
          letterSpacing: '0.01em',
          marginLeft: '-12px'
        }}
      >
        Элегия
      </span>
      <div style={{ width: iconSize, height: iconSize, flexShrink: 0, overflow: 'visible', marginLeft: '-8px' }}>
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
  );
}