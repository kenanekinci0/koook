import React, { useState } from 'react';
import { Banner, SlotConfig, getEffectivePosition } from '../types';
import { X, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';

interface MobileStickyBannerProps {
  banners: Banner[];
  config: SlotConfig;
  onBannerClick: (bannerId: string, url: string) => void;
}

export const MobileStickyBanner: React.FC<MobileStickyBannerProps> = ({
  banners,
  config,
  onBannerClick,
}) => {
  const [closed, setClosed] = useState(false);

  if (!config.mobileBottomStickyEnabled || closed) {
    return null;
  }

  const mobileBanner = banners.find(
    b => getEffectivePosition(b) === 'bottom_mobile_sticky' && b.active
  ) || banners.find(b => b.active);

  if (!mobileBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden p-2 sm:p-3 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 text-white shadow-2xl animate-slide-up">
      <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
        {/* Banner Content */}
        <div 
          onClick={() => onBannerClick(mobileBanner.id, mobileBanner.targetUrl)}
          className="flex-1 flex items-center gap-3 cursor-pointer min-w-0"
        >
          <span className="px-2 py-1 bg-amber-500 text-slate-950 font-black text-[10px] rounded uppercase shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            SPONSOR
          </span>
          <div className="min-w-0">
            <h5 className="font-extrabold text-xs truncate text-white">
              {mobileBanner.title}
            </h5>
            <p className="text-[11px] text-slate-300 truncate">
              {mobileBanner.subtitle || mobileBanner.advertiserName}
            </p>
          </div>
        </div>

        {/* CTA & Close */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onBannerClick(mobileBanner.id, mobileBanner.targetUrl)}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black rounded-lg flex items-center gap-1 shadow-md active:scale-95 transition-transform"
          >
            <span>{mobileBanner.buttonText || 'Git'}</span>
            <ExternalLink className="w-3 h-3" />
          </button>

          <button
            onClick={() => setClosed(true)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
