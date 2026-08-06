import React, { useState, useEffect } from 'react';

interface LogoProps {
  logoUrl?: string;
  logoText?: string;
  logoType?: 'svg' | 'image' | 'text';
  className?: string;
  height?: number | string;
  showTextOnMobile?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  logoUrl,
  logoText = 'ODEX',
  logoType = 'svg',
  className = '', 
  height = 42,
  showTextOnMobile = false
}) => {
  const [imgError, setImgError] = useState(false);

  // Reset image error state if logoUrl changes
  useEffect(() => {
    setImgError(false);
  }, [logoUrl]);

  const numHeight = typeof height === 'number' ? height : parseInt(String(height), 10) || 42;
  const heightPx = `${numHeight}px`;

  // Render Image Logo if URL is provided and not errored (or if type is 'image')
  if ((logoType === 'image' || logoUrl) && logoUrl && !imgError) {
    return (
      <div className={`flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`}>
        <img
          src={logoUrl}
          alt={logoText || 'Uygulama Logosu'}
          onError={() => setImgError(true)}
          style={{ height: heightPx, width: 'auto', borderRadius: '10px' }}
          className="object-contain select-none transition-all rounded-[10px] shrink-0"
        />

        {logoText && logoText.trim() && (
          <span 
            className={`${
              showTextOnMobile ? 'inline-block' : 'hidden sm:inline-block'
            } font-black text-base sm:text-lg tracking-tight text-white leading-none shrink-0 drop-shadow-xs`}
          >
            {logoText.trim()}
          </span>
        )}
      </div>
    );
  }

  // Render Typographic Text Badge Logo if type is 'text'
  if (logoType === 'text') {
    const badgeText = logoText && logoText.trim() ? logoText.trim() : 'ODEX';
    return (
      <div className={`flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`}>
        <div 
          style={{ height: heightPx, width: heightPx, borderRadius: '10px' }}
          className="flex items-center justify-center bg-gradient-to-tr from-sky-600 via-indigo-600 to-purple-600 rounded-[10px] text-white font-black shadow-md border border-white/20 select-none shrink-0"
        >
          <span className="text-base font-black uppercase">{badgeText.charAt(0)}</span>
        </div>

        <span 
          className={`${
            showTextOnMobile ? 'inline-block' : 'hidden sm:inline-block'
          } font-black text-base sm:text-lg tracking-tight text-white leading-none shrink-0 drop-shadow-xs`}
        >
          {badgeText}
        </span>
      </div>
    );
  }

  // Render Default SVG Logo (Square icon mark with 10px radius + Text on the right for Tablet & PC)
  const displayText = logoText && logoText.trim() ? logoText.trim() : 'ODEX';

  return (
    <div className={`flex items-center gap-2.5 sm:gap-3 shrink-0 ${className}`}>
      {/* 42px x 42px Square Logo Icon with border-radius: 10px */}
      <div 
        style={{ height: heightPx, width: heightPx, borderRadius: '10px' }}
        className="overflow-hidden rounded-[10px] shrink-0 flex items-center justify-center bg-slate-900 border border-slate-700/60 shadow-md"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          style={{ height: heightPx, width: heightPx }}
          className="select-none rounded-[10px]"
        >
          <defs>
            <linearGradient id="gradA" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0296D8" />
              <stop offset="100%" stopColor="#8371D9" />
            </linearGradient>

            <linearGradient id="gradB" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#CB55C0" />
              <stop offset="100%" stopColor="#F28E0E" />
            </linearGradient>
          </defs>

          <g transform="translate(5,5) scale(1.7)">
            <path
              d="M2 2V30H30v-.047l-6.95-7L16.1 15.946l6.95-7.012L29.938 2Z"
              fill="url(#gradA)"
            />
            <path
              d="M16.318 2 2 16.318V30h.124L16.132 15.992l-.031-.031L23.05 8.95 29.938 2Z"
              fill="url(#gradB)"
            />
          </g>
        </svg>
      </div>

      {/* Brand Text on the right - Visible on Tablet and PC (sm: and above) */}
      {displayText && (
        <span 
          className={`${
            showTextOnMobile ? 'inline-block' : 'hidden sm:inline-block'
          } font-black text-base sm:text-lg tracking-tight text-white leading-none shrink-0 drop-shadow-xs`}
        >
          {displayText}
        </span>
      )}
    </div>
  );
};


