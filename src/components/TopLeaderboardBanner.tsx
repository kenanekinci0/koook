import React, { useState, useEffect } from 'react';
import { Banner, SlotConfig, getEffectivePosition } from '../types';
import { BannerDisplay } from './BannerDisplay';
import { Crown, PlusCircle, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

interface TopLeaderboardBannerProps {
  banners: Banner[];
  config: SlotConfig;
  onBannerClick: (bannerId: string, url: string) => void;
  onOpenAddModal: (position: 'top_leaderboard') => void;
}

export const TopLeaderboardBanner: React.FC<TopLeaderboardBannerProps> = ({
  banners,
  config,
  onBannerClick,
  onOpenAddModal,
}) => {
  const activeBanners = banners.filter(b => getEffectivePosition(b) === 'top_leaderboard' && b.active);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!config.autoRotate || activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % activeBanners.length);
    }, (config.rotationIntervalSec || 7) * 1000);
    return () => clearInterval(interval);
  }, [config.autoRotate, config.rotationIntervalSec, activeBanners.length]);

  if (!config.topLeaderboardEnabled) {
    return null;
  }

  const currentBanner = activeBanners[currentIndex] || activeBanners[0];

  return (
    <div className="w-full">
      {/* Main Banner Container */}
      {currentBanner ? (
        <div className="relative group">
          <BannerDisplay
            banner={currentBanner}
            showAdLabel={config.showAdLabels}
            onBannerClick={onBannerClick}
            horizontal={true}
            disableHoverTransform={true}
          />

          {/* Carousel Arrows if multiple Ana Sponsors */}
          {activeBanners.length > 1 && (
            <div className="absolute right-3 bottom-3 sm:top-3 sm:bottom-auto z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2 py-1 rounded-xl border border-white/20 shadow-md">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(prev => (prev - 1 + activeBanners.length) % activeBanners.length);
                }}
                className="p-1 hover:bg-white/20 text-white rounded-lg transition-colors"
                title="Önceki Ana Sponsor"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-mono text-amber-300 font-bold px-1">
                {currentIndex + 1}/{activeBanners.length}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(prev => (prev + 1) % activeBanners.length);
                }}
                className="p-1 hover:bg-white/20 text-white rounded-lg transition-colors"
                title="Sonraki Ana Sponsor"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl p-5 sm:p-6 text-center flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#172033] shadow-md">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg shrink-0">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-black text-sm sm:text-base text-white">
                Ana Sponsorluk Alanı
              </h4>
              <p className="text-xs text-slate-300 mt-0.5">
                Masaüstü ve mobilde sayfanın en üstünde yüksek görünürlük.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
