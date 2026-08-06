import React, { useState, useEffect } from 'react';
import { Banner, ThemePalette } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DenemeBonuslariSliderProps {
  banners: Banner[];
  activePalette?: ThemePalette;
  onBannerClick: (bannerId: string, url: string) => void;
}

// Preset cover graphics for slot & casino logos/games
const GAME_COVERS: Record<string, string> = {
  starlight: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&auto=format&fit=crop&q=80',
  bonanza: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?w=300&auto=format&fit=crop&q=80',
  olympus: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300&auto=format&fit=crop&q=80',
  mars: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80',
  stake: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&auto=format&fit=crop&q=80',
  pasha: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&auto=format&fit=crop&q=80',
  default: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&auto=format&fit=crop&q=80',
};

// Default clean bonus list
const DEFAULT_BONUS_ITEMS = [
  {
    id: 'bonus-mars',
    title: 'mars bahis',
    subtitle: 'tam 200tl deneme bonusu',
    amount: '1000TL',
    targetUrl: 'https://example.com/marsbahis',
    coverImage: GAME_COVERS.starlight,
  },
  {
    id: 'bonus-oto',
    title: 'oto bet',
    subtitle: 'Sweet Bonanza Oyununda',
    amount: '500TL',
    targetUrl: 'https://example.com/otobet',
    coverImage: GAME_COVERS.bonanza,
  },
  {
    id: 'bonus-betine',
    title: 'betine',
    subtitle: 'Gates of Olympus 1000 Oyununda',
    amount: '2000TL',
    targetUrl: 'https://example.com/betine',
    coverImage: GAME_COVERS.olympus,
  },
  {
    id: 'bonus-pasha',
    title: 'pashagaming',
    subtitle: 'Big Bass Splash 100 Freespin',
    amount: '1500TL',
    targetUrl: 'https://example.com/pashagaming',
    coverImage: GAME_COVERS.pasha,
  },
  {
    id: 'bonus-stake',
    title: 'stake casino',
    subtitle: 'Anında Hesaba $21 Nakit',
    amount: '750TL',
    targetUrl: 'https://example.com/stake',
    coverImage: GAME_COVERS.stake,
  },
  {
    id: 'bonus-bahiscom',
    title: 'bahis.com',
    subtitle: 'Her Gün %100 Çevrimsiz Bonus',
    amount: '2500TL',
    targetUrl: 'https://example.com/bahiscom',
    coverImage: GAME_COVERS.mars,
  },
];

export const DenemeBonuslariSlider: React.FC<DenemeBonuslariSliderProps> = ({
  banners,
  activePalette,
  onBannerClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const bonusBanners = banners.filter(b => b.active);

  const displayItems = bonusBanners.length >= 3 
    ? bonusBanners.map((b, idx) => {
        const subtitle = b.subtitle || '1000₺ DENEME BONUSU';
        const amountMatch = subtitle.match(/^(\d+₺|\$\d+|\d+TL|\d+\s*tl|HERGÜN|[A-Z0-9₺$%]+)/i);
        const amount = b.badgeText || (amountMatch ? amountMatch[1] : '1000TL');

        let coverImage = b.imageUrl;
        if (!coverImage) {
          const t = b.title.toLowerCase();
          if (t.includes('mars')) coverImage = GAME_COVERS.starlight;
          else if (t.includes('oto') || t.includes('sweet')) coverImage = GAME_COVERS.bonanza;
          else if (t.includes('betine') || t.includes('olympus')) coverImage = GAME_COVERS.olympus;
          else if (t.includes('pasha')) coverImage = GAME_COVERS.pasha;
          else if (t.includes('stake')) coverImage = GAME_COVERS.stake;
          else {
            const keys = Object.keys(GAME_COVERS);
            coverImage = GAME_COVERS[keys[idx % keys.length]];
          }
        }

        return {
          id: b.id,
          title: b.title.toLowerCase(),
          subtitle: subtitle,
          amount: amount,
          targetUrl: b.targetUrl,
          coverImage: coverImage,
        };
      })
    : DEFAULT_BONUS_ITEMS;

  const totalItems = displayItems.length;

  useEffect(() => {
    if (totalItems <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalItems);
    }, 3000);
    return () => clearInterval(timer);
  }, [totalItems]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const card0 = displayItems[currentIndex % totalItems];
  const card1 = displayItems[(currentIndex + 1) % totalItems];
  const card2 = displayItems[(currentIndex + 2) % totalItems];

  const renderCard = (
    item: typeof DEFAULT_BONUS_ITEMS[0], 
    responsiveVisibilityClass: string
  ) => {
    return (
      <div
        key={item.id}
        onClick={() => onBannerClick(item.id, item.targetUrl)}
        className={`${responsiveVisibilityClass} bg-[#1f2b42] hover:bg-[#283957] border border-slate-700/80 rounded-2xl p-3 shadow-md transition-all duration-300 cursor-pointer group items-center gap-3 relative overflow-hidden`}
        style={{ backgroundColor: '#1f2b42' }}
      >
        {/* LEFT THUMBNAIL CONTAINER - VIP CARD STYLE FIT */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-[#121c2e] border border-white/10 p-1.5 flex items-center justify-center shadow-inner relative">
          <img
            src={item.coverImage}
            alt={item.title}
            className="max-h-full max-w-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* RIGHT TEXT CONTENT */}
        <div className="flex flex-col justify-center min-w-0 flex-1 space-y-0.5">
          {/* Brand/Sponsor Title */}
          <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide truncate group-hover:text-amber-300 transition-colors">
            {item.title}
          </h3>

          {/* Subtitle / Game detail */}
          {item.subtitle && (
            <p className="text-[11px] font-normal text-slate-400 truncate">
              {item.subtitle}
            </p>
          )}

          {/* Bonus Amount Callout */}
          <div className="text-xs sm:text-sm font-black text-[#00bfff] tracking-tight mt-0.5">
            {item.amount}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="space-y-3 w-full my-3">
      {/* HEADER BAR */}
      <div className="flex items-center justify-between px-0.5 pb-0.5">
        <h2 className="text-xs sm:text-sm font-bold text-slate-300 tracking-wider uppercase">
          DENEME BONUSLARI
        </h2>

        {/* NAV ARROWS */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={prevSlide}
            aria-label="Önceki Bonus"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#1f2b42] hover:bg-[#283957] text-slate-300 border border-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Sonraki Bonus"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#1f2b42] hover:bg-[#283957] text-slate-300 border border-slate-700 flex items-center justify-center transition-all cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* RESPONSIVE GRID: 1 ON MOBILE, 2 ON TABLET, 3 ON PC */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* CARD 0: Visible on Mobile, Tablet & PC */}
        {renderCard(card0, 'flex col-span-1')}

        {/* CARD 1: Hidden on Mobile, Visible on Tablet & PC */}
        {renderCard(card1, 'hidden md:flex col-span-1')}

        {/* CARD 2: Hidden on Mobile & Tablet, Visible on PC */}
        {renderCard(card2, 'hidden lg:flex col-span-1')}
      </div>
    </section>
  );
};
