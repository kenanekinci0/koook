import React from 'react';
import { Banner, SlotConfig } from '../types';
import { BannerDisplay } from './BannerDisplay';

interface InFeedBannerProps {
  banners: Banner[];
  config: SlotConfig;
  onBannerClick: (bannerId: string, url: string) => void;
}

export const InFeedBanner: React.FC<InFeedBannerProps> = ({
  banners,
  config,
  onBannerClick,
}) => {
  if (!config.inFeedEnabled) return null;

  const activeBanners = banners.filter(b => b.position === 'in_feed' && b.active);
  const banner = activeBanners[0];

  if (!banner) return null;

  return (
    <div className="my-8 w-full">
      <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5 px-1 flex items-center justify-between">
        <span>Önerilen Sponsorlu İçerik</span>
        <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">Ad</span>
      </div>
      <BannerDisplay
        banner={banner}
        showAdLabel={config.showAdLabels}
        onBannerClick={onBannerClick}
        horizontal={true}
        className="w-full shadow-lg hover:shadow-xl transition-all"
      />
    </div>
  );
};
