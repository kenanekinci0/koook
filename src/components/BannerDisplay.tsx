import React from 'react';
import DOMPurify from 'dompurify';
import { Banner, getAnimationClass } from '../types';
import { ExternalLink, Sparkles, Crown, ShieldCheck, Star } from 'lucide-react';

interface BannerDisplayProps {
  banner: Banner;
  showAdLabel?: boolean;
  onBannerClick: (bannerId: string, url: string) => void;
  className?: string;
  compact?: boolean;
  horizontal?: boolean;
  disableHoverTransform?: boolean;
}

export const BannerDisplay: React.FC<BannerDisplayProps> = ({
  banner,
  showAdLabel = true,
  onBannerClick,
  className = '',
  compact = false,
  horizontal = false,
  disableHoverTransform = false,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onBannerClick(banner.id, banner.targetUrl);
  };

  const renderTierIcon = () => {
    if (banner.tier === 'ana') {
      return <Crown className="w-3.5 h-3.5 text-amber-300 animate-pulse" />;
    }
    if (banner.tier === 'vip') {
      return <Star className="w-3.5 h-3.5 text-purple-300" />;
    }
    return <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />;
  };

  const getTierDefaultBadge = () => {
    if (banner.badgeText) return banner.badgeText;
    if (banner.tier === 'ana') return '👑 ANA SPONSOR';
    if (banner.tier === 'vip') return '⭐ VIP SPONSOR';
    return '🛡️ GÜVENİLİR SPONSOR';
  };

  if (banner.type === 'html' && banner.customHtml) {
    return (
      <div className={`relative group overflow-hidden rounded-2xl bg-slate-900 text-white shadow-md hover:shadow-2xl transition-all duration-300 ${className}`}>
        {showAdLabel && (
          <div className="absolute top-2 right-2 z-10 px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold bg-black/70 text-slate-200 rounded backdrop-blur-md pointer-events-none">
            SPONSOR
          </div>
        )}
        <div
          className="w-full h-full"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(banner.customHtml, {
              // script, iframe, event handler (onclick vb.) gibi tehlikeli içerikler temizlenir
              FORBID_TAGS: ['script', 'iframe', 'object', 'embed', 'style'],
              FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover'],
            }),
          }}
          onClick={handleClick}
        />
      </div>
    );
  }

  if (horizontal) {
    return (
      <div
        onClick={handleClick}
        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${banner.bgColor} cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 ${
          disableHoverTransform ? '[&:hover]:transform-none hover:translate-y-0 hover:scale-100' : getAnimationClass(banner.animation)
        } ${className}`}
        style={{ color: banner.textColor }}
      >
        {/* Subtle shine / sheen hover overlay */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors pointer-events-none" />

        {/* Ad Tag Top Right */}
        {showAdLabel && (
          <span className="absolute top-2.5 right-3 z-20 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-widest bg-black/60 text-slate-200 rounded-md backdrop-blur-md">
            SPONSOR
          </span>
        )}

        {/* Left / Middle Content Area */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto flex-1 min-w-0 pr-0 md:pr-12">
          {/* Image / Logo */}
          {banner.imageUrl && !compact && (
            <div className="w-full sm:w-40 h-20 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-black/25 flex items-center justify-center p-2 shadow-inner">
              <img
                src={banner.imageUrl}
                alt={banner.title}
                className={`max-w-full max-h-full object-contain ${disableHoverTransform ? '' : 'group-hover:scale-105'} transition-transform duration-500`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {/* Banner Text & Badges */}
          <div className="flex-1 min-w-0 text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <span
                className="px-2.5 py-0.5 text-[10px] font-black uppercase rounded-md shadow-sm tracking-wider inline-flex items-center gap-1"
                style={{
                  backgroundColor: banner.badgeBg || (banner.tier === 'ana' ? '#b45309' : banner.tier === 'vip' ? '#6366f1' : '#2563eb'),
                  color: '#ffffff',
                }}
              >
                {renderTierIcon()}
                <span>{getTierDefaultBadge()}</span>
              </span>

              <span className="text-[11px] opacity-85 font-semibold inline-flex items-center gap-1">
                {banner.advertiserName}
                {banner.verified && (
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" title="Onaylı Sponsor" />
                )}
              </span>
            </div>

            <h4 className="font-black text-sm sm:text-base md:text-lg leading-tight group-hover:underline text-white">
              {banner.title}
            </h4>

            {banner.subtitle && !compact && (
              <p className="text-xs opacity-90 line-clamp-2 leading-relaxed font-normal">
                {banner.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* CTA Button Right */}
        <div className="shrink-0 w-full sm:w-auto flex justify-center sm:justify-end">
          <button
            className={`w-full sm:w-auto px-5 py-2.5 text-xs font-black rounded-xl shadow-lg transition-transform active:scale-95 ${disableHoverTransform ? '' : 'group-hover:scale-105'} flex items-center justify-center gap-2`}
            style={{
              backgroundColor: banner.buttonBg || '#ffffff',
              color: banner.buttonTextColor || '#0f172a',
            }}
          >
            <span>{banner.buttonText || 'BONUS AL'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${banner.bgColor} cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300 flex ${
        horizontal ? 'flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 gap-4' : 'flex-col justify-between p-4 sm:p-5'
      } ${getAnimationClass(banner.animation)} ${className}`}
      style={{ color: banner.textColor }}
    >
      {/* Subtle shine / sheen hover overlay */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors pointer-events-none" />

      {/* Header Row: Badge & Ad Tag */}
      <div className="relative z-10 flex items-center justify-between gap-2 w-full mb-2">
        <span
          className="px-2.5 py-1 text-[10px] sm:text-xs font-black uppercase rounded-lg shadow-sm tracking-wider flex items-center gap-1.5"
          style={{
            backgroundColor: banner.badgeBg || (banner.tier === 'ana' ? '#b45309' : banner.tier === 'vip' ? '#6366f1' : '#2563eb'),
            color: '#ffffff',
          }}
        >
          {renderTierIcon()}
          <span>{getTierDefaultBadge()}</span>
        </span>

        {showAdLabel && (
          <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-black/50 text-slate-200 rounded-md backdrop-blur-md">
            SPONSOR
          </span>
        )}
      </div>

      {/* Image if provided */}
      {banner.imageUrl && !compact && (
        <div className={`relative z-10 my-2 overflow-hidden rounded-xl shadow-md bg-black/20 flex items-center justify-center p-1 ${horizontal ? 'w-full sm:w-36 h-28 shrink-0' : 'w-full h-36 sm:h-44'}`}>
          <img
            src={banner.imageUrl}
            alt={banner.title}
            className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      )}

      {/* Banner Text Body */}
      <div className="relative z-10 flex-1 my-1">
        <div className="flex items-center gap-1.5 text-[11px] opacity-85 font-medium mb-1">
          <span>{banner.advertiserName}</span>
          {banner.verified && (
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" title="Onaylı Sponsor" />
          )}
        </div>

        <h4 className={`font-extrabold leading-snug group-hover:underline ${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'}`}>
          {banner.title}
        </h4>

        {banner.subtitle && !compact && (
          <p className="text-xs opacity-90 mt-1 line-clamp-3 leading-relaxed font-normal">
            {banner.subtitle}
          </p>
        )}
      </div>

      {/* CTA Button Footer */}
      <div className={`relative z-10 mt-3 pt-3 flex items-center justify-between border-t border-white/20 w-full ${horizontal ? 'sm:mt-0 sm:pt-0 sm:border-none sm:shrink-0' : ''}`}>
        <button
          className="px-4 py-2 text-xs font-black rounded-xl shadow-md transition-transform active:scale-95 group-hover:scale-105 flex items-center gap-1.5"
          style={{
            backgroundColor: banner.buttonBg || '#ffffff',
            color: banner.buttonTextColor || '#0f172a',
          }}
        >
          <span>{banner.buttonText || 'BONUS AL'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
