import React, { useState, useEffect } from 'react';
import { Banner, SlotConfig, getAnimationClass, getEffectivePosition } from '../types';
import { THEME_PALETTES } from '../data/initialData';
import { Crown, PlusCircle, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

interface RightSkyscraperBannerProps {
  banners: Banner[];
  config: SlotConfig;
  onBannerClick: (bannerId: string, url: string) => void;
  onOpenAddModal: (position: 'right_skyscraper') => void;
}

export const RightSkyscraperBanner: React.FC<RightSkyscraperBannerProps> = ({
  banners,
  config,
  onBannerClick,
  onOpenAddModal,
}) => {
  const activeBanners = banners.filter(
    b => getEffectivePosition(b) === 'right_skyscraper' && b.active
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!config.autoRotate || activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % activeBanners.length);
    }, (config.rotationIntervalSec || 7) * 1000);
    return () => clearInterval(interval);
  }, [config.autoRotate, config.rotationIntervalSec, activeBanners.length]);

  if (!config.rightEnabled) {
    return null;
  }

  const currentBanner = activeBanners[currentIndex] || activeBanners[0];
  const activePalette = THEME_PALETTES.find(p => p.id === config.themePaletteId) || THEME_PALETTES[0];

  return (
    <div className="w-full">
      {currentBanner ? (
        <div 
          style={{ backgroundColor: activePalette.cardBg, borderColor: activePalette.borderColor }}
          className={`border rounded-2xl p-4 shadow-lg space-y-4 transition-colors duration-300 ${getAnimationClass(currentBanner.animation)}`}
        >
          {currentBanner.imageUrl ? (
            <div 
              style={{ backgroundColor: activePalette.mainBg }}
              className="w-full h-44 rounded-xl overflow-hidden relative group flex items-center justify-center p-1.5"
            >
              <img
                src={currentBanner.imageUrl}
                alt={currentBanner.title}
                className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : (
            <div className="w-full h-24 rounded-xl bg-[#111723] flex items-center justify-center font-black text-2xl text-slate-200">
              {currentBanner.title.substring(0, 2).toUpperCase()}
            </div>
          )}

          <div className="space-y-1">
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              {currentBanner.advertiserName}
            </div>
            <h3 className="text-sm font-black text-white leading-snug">
              {currentBanner.title}
            </h3>
            {currentBanner.subtitle && (
              <p className="text-xs font-bold text-rose-400 mt-1">
                {currentBanner.subtitle}
              </p>
            )}
          </div>

          <button
            onClick={() => onBannerClick(currentBanner.id, currentBanner.targetUrl)}
            className="w-full py-2.5 px-3 bg-rose-600 hover:bg-rose-500 text-white text-xs font-black rounded-xl shadow transition-all flex items-center justify-center gap-1.5 active:scale-95"
          >
            <span>{currentBanner.buttonText || 'BONUS AL'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          {/* Pagination controls if multiple banners */}
          {activeBanners.length > 1 && (
            <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-400">
              <button
                onClick={() => setCurrentIndex(prev => (prev - 1 + activeBanners.length) % activeBanners.length)}
                className="p-1 hover:bg-slate-800 text-slate-300 rounded transition-colors"
                title="Önceki Sponsor"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1">
                {activeBanners.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === currentIndex ? 'w-4 bg-slate-300' : 'w-1.5 bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => setCurrentIndex(prev => (prev + 1) % activeBanners.length)}
                className="p-1 hover:bg-slate-800 text-slate-300 rounded transition-colors"
                title="Sonraki Sponsor"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-[#172033] rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center text-center gap-3 min-h-[260px]">
          <div className="w-12 h-12 rounded-xl bg-[#111723] text-slate-300 flex items-center justify-center">
            <Crown className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <h5 className="font-bold text-xs text-white uppercase tracking-wider">
              SPONSORLUK ALANI
            </h5>
            <p className="text-[11px] text-slate-400 mt-1">
              Sağ sabit kule sponsorluk alanı
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
