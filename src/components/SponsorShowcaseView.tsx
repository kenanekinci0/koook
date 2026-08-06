import React, { useState } from 'react';
import { Banner, SlotConfig, SocialLink, SidebarPage, getAnimationClass, getEffectivePosition } from '../types';
import { THEME_PALETTES } from '../data/initialData';
import { RightSkyscraperBanner } from './RightSkyscraperBanner';
import { TopLeaderboardBanner } from './TopLeaderboardBanner';
import { DenemeBonuslariSlider } from './DenemeBonuslariSlider';
import { Logo } from './Logo';
import { 
  Crown, 
  ShieldCheck, 
  Search, 
  Home, 
  Star, 
  HelpCircle, 
  MessageSquare, 
  FileText, 
  Gift, 
  ChevronDown,
  Youtube,
  Send,
  Menu,
  X,
  Smartphone,
  Download,
  Twitter,
  Instagram,
  Globe,
  Share2,
  ExternalLink,
  MoreHorizontal,
  Link as LinkIcon,
  Compass
} from 'lucide-react';

interface SponsorShowcaseViewProps {
  banners: Banner[];
  config: SlotConfig;
  socialLinks?: SocialLink[];
  sidebarPages?: SidebarPage[];
  onBannerClick: (bannerId: string, url: string) => void;
  onOpenAddModal: (tierOrPos?: 'ana' | 'vip' | 'guvenilir' | 'right_skyscraper' | 'left_skyscraper') => void;
  onNavigateToAdmin: () => void;
}

export const SponsorShowcaseView: React.FC<SponsorShowcaseViewProps> = ({
  banners,
  config,
  socialLinks = [],
  sidebarPages = [],
  onBannerClick,
  onOpenAddModal,
  onNavigateToAdmin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNavTab, setActiveNavTab] = useState<string>('sponsorlar');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState<boolean>(false);
  const [socialDropdownOpen, setSocialDropdownOpen] = useState<boolean>(false);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const activePalette = THEME_PALETTES.find(p => p.id === config.themePaletteId) || THEME_PALETTES[0];
  const activeBanners = banners.filter(b => b.active);
  const activeSocialLinks = socialLinks.filter(s => s.active);

  // Top main sponsors for search modal recommendations
  const recommendedAnaSponsors = activeBanners.filter(b => b.tier === 'ana').slice(0, 6);
  const suggestedSearchSponsors = recommendedAnaSponsors.length > 0 ? recommendedAnaSponsors : activeBanners.slice(0, 6);

  const telegramLinks = activeSocialLinks.filter(s => s.platform === 'telegram');
  const otherSocialLinks = activeSocialLinks.filter(s => s.platform !== 'telegram');

  const getSocialIcon = (platform: SocialLink['platform']) => {
    switch (platform) {
      case 'telegram':
        return <Send className="w-4 h-4 text-sky-400" />;
      case 'twitter':
        return <Twitter className="w-4 h-4 text-slate-300" />;
      case 'instagram':
        return <Instagram className="w-4 h-4 text-pink-400" />;
      case 'youtube':
        return <Youtube className="w-4 h-4 text-rose-500" />;
      case 'discord':
        return <MessageSquare className="w-4 h-4 text-indigo-400" />;
      default:
        return <Globe className="w-4 h-4 text-slate-300" />;
    }
  };

  // Filter by category and search
  const filteredBanners = activeBanners.filter(b => {
    const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;
    const matchesSearch = 
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.advertiserName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.subtitle && b.subtitle.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Categorize banners into sponsor tiers
  const anaSponsors = filteredBanners.filter(
    b => b.tier === 'ana' && 
         getEffectivePosition(b) !== 'right_skyscraper' && 
         getEffectivePosition(b) !== 'left_skyscraper' && 
         getEffectivePosition(b) !== 'bottom_mobile_sticky' &&
         !b.title.toLowerCase().includes('mobil uygulama')
  );

  const vipSponsors = filteredBanners.filter(
    b => b.tier === 'vip' && 
         getEffectivePosition(b) !== 'left_skyscraper' && 
         getEffectivePosition(b) !== 'bottom_mobile_sticky'
  );

  const guvenilirSponsors = filteredBanners.filter(
    b => (b.tier === 'guvenilir' || getEffectivePosition(b) === 'main_grid') && 
         b.tier !== 'ana' && 
         b.tier !== 'vip' &&
         getEffectivePosition(b) !== 'right_skyscraper' &&
         getEffectivePosition(b) !== 'left_skyscraper'
  );

  // Helper to render brand logos styled like the reference screenshot
  const renderBrandLogo = (banner: Banner) => {
    if (banner.imageUrl) {
      return (
        <div className="flex items-center gap-2 max-w-full overflow-hidden">
          <img
            src={banner.imageUrl}
            alt={banner.title}
            className="max-h-8 max-w-[90px] object-contain filter drop-shadow shrink-0"
          />
          {(banner.advertiserName || banner.title) && (
            <span className="font-extrabold text-xs sm:text-sm text-slate-100 tracking-tight truncate">
              {banner.advertiserName || banner.title}
            </span>
          )}
        </div>
      );
    }

    const titleLower = banner.title.toLowerCase();

    if (titleLower.includes('mars')) {
      return (
        <div className="flex items-center font-black text-xl tracking-tight">
          <span className="text-amber-400 font-black">MARS</span>
          <span className="text-rose-500 italic font-black ml-1">BAHİS</span>
        </div>
      );
    }

    if (titleLower.includes('stake')) {
      return (
        <div className="flex items-center font-black text-2xl tracking-tighter text-emerald-400">
          Stake
        </div>
      );
    }

    if (titleLower.includes('pasha')) {
      return (
        <div className="flex items-center font-black text-lg tracking-tight">
          <span className="text-amber-400">PASHA</span>
          <span className="text-white text-xs ml-1">GAMING</span>
        </div>
      );
    }

    if (titleLower.includes('mega')) {
      return (
        <div className="flex items-center font-black text-lg tracking-tight">
          <span className="text-purple-400">MEGA</span>
          <span className="text-amber-400">BAHİS</span>
        </div>
      );
    }

    if (titleLower.includes('royal')) {
      return (
        <div className="flex items-center font-black text-lg tracking-tight">
          <span className="text-amber-300">ROYAL</span>
          <span className="text-yellow-500 text-xs ml-1">CASINO</span>
        </div>
      );
    }

    if (titleLower.includes('tipobet')) {
      return (
        <div className="flex items-center font-black text-2xl tracking-tight">
          <span className="text-emerald-400">tipo</span>
          <span className="text-white italic ml-0.5">bet</span>
        </div>
      );
    }

    if (titleLower.includes('otobet')) {
      return (
        <div className="flex items-center gap-1.5 font-black text-2xl tracking-tight">
          <div className="w-5 h-5 rounded-full border-[3px] border-amber-500 border-t-transparent -rotate-45 shrink-0" />
          <span className="text-white">oto</span>
          <span className="text-amber-500">bet</span>
        </div>
      );
    }

    if (titleLower.includes('onwin')) {
      return (
        <div className="flex items-center font-black text-2xl tracking-wider">
          <span className="text-fuchsia-500">ON</span>
          <span className="text-white ml-0.5">WIN.</span>
        </div>
      );
    }

    if (titleLower.includes('xslot')) {
      return (
        <div className="flex items-center gap-1.5 font-black text-xl tracking-tight">
          <span className="text-amber-500 text-xl">❖</span>
          <span className="text-white font-black">xslot</span>
          <span className="text-slate-400 font-normal text-xs">.com</span>
        </div>
      );
    }

    if (titleLower.includes('starz')) {
      return (
        <div className="flex items-center gap-1.5 font-black text-xl tracking-tight">
          <span className="text-amber-400 text-xl">☀</span>
          <span className="text-white">starz</span>
          <span className="text-amber-500">bet</span>
        </div>
      );
    }

    if (titleLower.includes('saha')) {
      return (
        <div className="flex items-center gap-1 px-2 py-0.5 border-2 border-emerald-500 rounded-lg font-black text-xl tracking-tight">
          <span className="text-emerald-400">saha</span>
          <span className="text-emerald-500 italic">bet</span>
        </div>
      );
    }

    if (titleLower.includes('supertotobet')) {
      return (
        <div className="flex flex-col items-center">
          <span className="text-white font-black text-lg tracking-tighter">SUPERTOTOBET</span>
          <div className="w-full h-1 bg-rose-600 rounded-full mt-0.5" />
        </div>
      );
    }

    if (titleLower.includes('betturkey')) {
      return (
        <div className="flex items-center font-black text-xl tracking-tight text-white">
          <span>bet</span>
          <span className="text-sky-400">turkey</span>
          <span className="text-slate-400 text-xs font-normal">.com</span>
        </div>
      );
    }

    if (titleLower.includes('herkul')) {
      return (
        <div className="flex items-center gap-1.5 font-black text-lg tracking-wider text-amber-300">
          <span className="text-xl">🦁</span>
          <span>HERKULBET®</span>
        </div>
      );
    }

    if (titleLower.includes('dodo')) {
      return (
        <div className="flex items-center gap-1.5 font-black text-xl text-sky-400">
          <div className="w-6 h-6 rounded-full bg-sky-500 text-slate-900 font-black text-xs flex items-center justify-center shrink-0">d</div>
          <span className="text-white">dodo</span>
          <span className="text-sky-400">bet</span>
        </div>
      );
    }

    if (titleLower.includes('taraf')) {
      return (
        <div className="flex items-center gap-1.5 font-black text-xl">
          <div className="w-6 h-6 rounded-full border-2 border-emerald-400 flex items-center justify-center text-xs text-emerald-400 font-black shrink-0">T</div>
          <span className="text-emerald-400">Taraf</span>
          <span className="text-white">Bet</span>
        </div>
      );
    }

    if (titleLower.includes('bahis')) {
      return (
        <div className="flex items-center gap-1.5 font-black text-xl">
          <span className="text-emerald-400 text-xl">🤝</span>
          <span className="text-white uppercase tracking-tight">BAHİS.COM</span>
        </div>
      );
    }

    return (
      <div className="font-black text-lg text-white tracking-wide uppercase">
        {banner.title}
      </div>
    );
  };

  const getBonusDetails = (banner: Banner) => {
    const subtitle = banner.subtitle || '1000₺ DENEME BONUSU';
    const amountMatch = subtitle.match(/^(\d+₺|\$\d+|HERGÜN|[A-Z0-9₺$%]+)/i);
    const amount = banner.badgeText || (amountMatch ? amountMatch[1] : '1000₺');
    let label = subtitle.replace(amount, '').trim();
    if (!label) label = 'DENEME BONUSU';
    return { amount, label };
  };

  return (
    <div 
      className="min-h-screen flex flex-col font-sans transition-colors duration-300"
      style={{ backgroundColor: activePalette.mainBg, color: activePalette.textColor }}
    >
      
      {/* TOP HEADER BAR */}
      {config.headerEnabled !== false && (
        <header 
          className="border-b sticky top-0 z-40 shadow-md transition-colors duration-300"
          style={{ backgroundColor: activePalette.cardBg, borderColor: activePalette.borderColor }}
        >
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            
            {/* Mobile Menu Toggle & Brand Logo */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg lg:hidden"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <div className="flex items-center gap-2.5">
                <Logo 
                  height={42} 
                  logoUrl={config.logoUrl} 
                  logoText={config.logoText} 
                  logoType={config.logoType} 
                />
              </div>
            </div>

            {/* Desktop Header Search Bar */}
            <div className="hidden md:flex items-center flex-1 max-w-md mx-4 relative">
              <Search className="w-4 h-4 absolute left-3.5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Sponsorlarda veya bonuslarda ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ backgroundColor: activePalette.mainBg, borderColor: activePalette.borderColor, color: activePalette.textColor }}
                className="w-full pl-10 pr-9 py-2 border text-xs sm:text-sm rounded-xl focus:outline-none transition-all placeholder:text-slate-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-slate-400 hover:text-white p-1"
                  title="Temizle"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Social Channels & Mobile Search Button in Header */}
            <div className="flex items-center gap-2 sm:gap-2.5 relative">
              {/* Mobile Search Button Trigger */}
              <button
                onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                className={`p-2.5 rounded-xl border transition-all flex items-center justify-center md:hidden cursor-pointer ${
                  mobileSearchOpen || searchQuery
                    ? 'bg-sky-600 text-white border-sky-500 shadow-md'
                    : 'bg-[#1f2b42] text-slate-200 border-slate-700/80 hover:text-white'
                }`}
                title="Arama Yap"
                aria-label="Arama Yap"
              >
                <Search className="w-4 h-4" />
                {searchQuery && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse ml-1" />
                )}
              </button>
              {/* Primary Telegram Channel Button (Directly Visible) */}
              {telegramLinks.length > 0 ? (
                telegramLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-black rounded-xl transition-all flex items-center gap-1.5 shadow-sm shrink-0 active:scale-95"
                    title={social.description || social.title}
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span className="hidden sm:inline">{social.title}</span>
                  </a>
                ))
              ) : (
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-black rounded-xl transition-all flex items-center gap-1.5 shadow-sm shrink-0 active:scale-95"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span className="hidden sm:inline">Telegram Kanalımız</span>
                </a>
              )}

              {/* Dropdown Menu for Social Channels (Horizontal Three Dots SVG Icon) */}
              <div className="relative">
                <button
                  onClick={() => setSocialDropdownOpen(!socialDropdownOpen)}
                  className="p-2.5 bg-[#1f2b42] hover:bg-[#2a3a59] text-slate-200 hover:text-white rounded-xl border border-slate-700/80 transition-all flex items-center justify-center shadow-sm shrink-0 cursor-pointer active:scale-95"
                  title="Sosyal Medya Hesaplarımız"
                  aria-label="Sosyal Medya Hesaplarımız"
                >
                  <MoreHorizontal className="w-5 h-5 text-slate-300" />
                </button>

                {socialDropdownOpen && (
                  <>
                    {/* Backdrop to close dropdown when clicking outside */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setSocialDropdownOpen(false)}
                    />

                    <div className="absolute right-0 mt-2 w-64 bg-[#172033] border border-slate-700/90 rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 space-y-1">
                      <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 flex items-center justify-between">
                        <span>Sosyal Medya Hesaplarımız</span>
                        <Share2 className="w-3 h-3 text-slate-400" />
                      </div>

                      {activeSocialLinks.length > 0 ? (
                        activeSocialLinks.map((social) => (
                          <a
                            key={social.id}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setSocialDropdownOpen(false)}
                            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#222f47] text-slate-200 hover:text-white transition-all text-xs font-semibold group"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {getSocialIcon(social.platform)}
                              <div className="truncate">
                                <p className="truncate font-bold text-slate-100">{social.title}</p>
                                {social.followerCount && (
                                  <p className="text-[10px] text-slate-400">{social.followerCount}</p>
                                )}
                              </div>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 transition-colors shrink-0" />
                          </a>
                        ))
                      ) : (
                        <div className="p-3 text-center text-xs text-slate-400">
                          Aktif sosyal medya bulunmuyor.
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>
      )}

      {/* MOBILE SEARCH DROPDOWN MODAL (Opened right under Header on Mobile) */}
      {mobileSearchOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setMobileSearchOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 md:hidden"
          />

          {/* Modal Container */}
          <div className="md:hidden fixed inset-x-0 top-[61px] z-50 bg-[#0c1527] border-b border-slate-800 shadow-2xl p-4 animate-in slide-in-from-top-2 duration-200 max-h-[85vh] overflow-y-auto">
            <div className="max-w-md mx-auto space-y-3.5">
              {/* Input Box */}
              <div className="relative flex items-center">
                <Search className="w-4 h-4 absolute left-3.5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Sponsorlarda veya bonuslarda ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-[#172238] border border-slate-700/80 rounded-xl text-xs font-medium text-white focus:outline-none focus:border-sky-500 transition-all placeholder:text-slate-500"
                />
                {searchQuery ? (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 p-1.5 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setMobileSearchOpen(false)}
                    className="absolute right-3 px-2 py-1 bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-bold"
                  >
                    Kapat
                  </button>
                )}
              </div>

              {/* SEARCH RESULTS OR SUGGESTED MAIN SPONSORS */}
              {searchQuery.trim() !== '' ? (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5 text-sky-400" />
                      <span>Arama Sonuçları ({filteredBanners.length} Site)</span>
                    </span>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-[10px] text-sky-400 hover:underline font-bold"
                    >
                      Temizle
                    </button>
                  </div>

                  {filteredBanners.length > 0 ? (
                    <div className="space-y-2 max-h-[320px] overflow-y-auto pr-0.5">
                      {filteredBanners.map((sponsor) => (
                        <div
                          key={sponsor.id}
                          onClick={() => {
                            onBannerClick(sponsor.id, sponsor.targetUrl);
                            setMobileSearchOpen(false);
                          }}
                          className="p-2.5 bg-[#172238] hover:bg-[#1f2e4c] border border-slate-700/80 rounded-xl transition-all flex items-center justify-between gap-3 group cursor-pointer active:scale-98"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-lg bg-slate-900 border border-white/10 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                              {sponsor.imageUrl ? (
                                <img src={sponsor.imageUrl} alt={sponsor.title} className="max-h-full max-w-full object-contain" />
                              ) : (
                                <span className="text-xs font-black text-amber-400 uppercase">{sponsor.title.slice(0, 2)}</span>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-bold text-white truncate group-hover:text-sky-400">{sponsor.title}</p>
                              <p className="text-[11px] text-amber-400 font-semibold truncate">{sponsor.subtitle || sponsor.badgeText || 'Bonus Fırsatı'}</p>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-lg shrink-0 transition-colors shadow-xs"
                          >
                            GİT
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center bg-[#172238] border border-slate-800 rounded-xl space-y-1">
                      <p className="text-xs font-bold text-slate-300">Aramanıza uygun sponsor bulunamadı.</p>
                      <p className="text-[11px] text-slate-500">Farklı bir kelime ile aramayı deneyebilirsiniz.</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2 pt-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Crown className="w-3.5 h-3.5 text-amber-400" />
                      <span>Önerilen Ana Sponsorlar</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 max-h-[240px] overflow-y-auto pr-0.5">
                    {suggestedSearchSponsors.map((sponsor) => (
                      <button
                        key={sponsor.id}
                        onClick={() => {
                          onBannerClick(sponsor.id, sponsor.targetUrl);
                          setMobileSearchOpen(false);
                        }}
                        className="p-2 bg-[#172238] hover:bg-[#1f2e4c] border border-slate-700/70 rounded-xl text-left transition-all flex items-center gap-2.5 group active:scale-95 cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-900 border border-white/10 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                          {sponsor.imageUrl ? (
                            <img src={sponsor.imageUrl} alt={sponsor.title} className="max-h-full max-w-full object-contain" />
                          ) : (
                            <span className="text-xs font-black text-amber-400 uppercase">{sponsor.title.slice(0, 2)}</span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-white truncate group-hover:text-sky-400">{sponsor.title}</p>
                          <p className="text-[10px] text-amber-400 font-semibold truncate">{sponsor.badgeText || 'Ana Sponsor'}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* MOBILE MENU BACKDROP */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* MAIN CONTAINER LAYOUT */}
      <div className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-6 flex gap-6 flex-1 relative">

        {/* LEFT SIDEBAR NAVIGATION */}
        {(config.leftEnabled !== false || mobileMenuOpen) && (
          <aside
            style={{ backgroundColor: activePalette.cardBg, borderColor: activePalette.borderColor }}
            className={`shrink-0 border rounded-2xl p-4 transition-all ${
              mobileMenuOpen
                ? 'fixed inset-x-3 top-16 max-h-[calc(100vh-80px)] overflow-y-auto z-50 block shadow-2xl animate-in fade-in slide-in-from-top-2'
                : 'hidden lg:block lg:w-60 lg:self-start lg:sticky lg:top-20 lg:shadow-lg'
            }`}
          >
            <div className="space-y-6">
              
              {/* DYNAMIC SIDEBAR PAGES GROUPED BY CATEGORY */}
              {sidebarPages.filter(p => p.active !== false).length > 0 ? (
                (() => {
                  const activePages = sidebarPages.filter(p => p.active !== false);
                  const categories = Array.from(new Set(activePages.map(p => p.category)));
                  
                  const getPageIcon = (iconName?: string, pageTitle?: string) => {
                    const name = (iconName || '').toLowerCase();
                    const title = (pageTitle || '').toLowerCase();
                    if (name === 'home' || title.includes('anasayfa')) return <Home className="w-4 h-4 text-sky-400 opacity-90 shrink-0" />;
                    if (name === 'star' || title.includes('sponsor')) return <Star className="w-4 h-4 text-amber-400 opacity-90 shrink-0" />;
                    if (name === 'crown' || title.includes('vip')) return <Crown className="w-4 h-4 text-amber-500 opacity-90 shrink-0" />;
                    if (name === 'gift' || title.includes('bonus')) return <Gift className="w-4 h-4 text-rose-400 opacity-90 shrink-0" />;
                    if (name === 'helpcircle' || title.includes('anket')) return <HelpCircle className="w-4 h-4 text-purple-400 opacity-90 shrink-0" />;
                    if (name === 'messagesquare' || title.includes('şikayet') || title.includes('öneri')) return <MessageSquare className="w-4 h-4 text-emerald-400 opacity-90 shrink-0" />;
                    if (name === 'filetext' || title.includes('affiliate') || title.includes('form')) return <FileText className="w-4 h-4 text-blue-400 opacity-90 shrink-0" />;
                    return <Compass className="w-4 h-4 text-slate-400 shrink-0" />;
                  };

                  return categories.map((category) => {
                    const catPages = activePages.filter(p => p.category === category);
                    return (
                      <div key={category} className="space-y-2">
                        <div className="text-[10px] font-black tracking-widest uppercase text-slate-400 px-2 flex items-center justify-between">
                          <span>{category}</span>
                        </div>
                        <nav className="space-y-1">
                          {catPages.map((page) => {
                            const isHome = page.url === '/#anasayfa' || page.title.toLowerCase() === 'anasayfa';
                            const isSponsors = page.url === '/#sponsorlar' || page.title.toLowerCase() === 'sponsorlar';
                            const isVip = page.url === '/#vip' || page.title.toLowerCase().includes('vip');
                            
                            let isNavActive = false;
                            if (isHome && activeNavTab === 'anasayfa') isNavActive = true;
                            if (isSponsors && activeNavTab === 'sponsorlar') isNavActive = true;
                            if (isVip && activeNavTab === 'vip') isNavActive = true;

                            const handleClick = () => {
                              setMobileMenuOpen(false);
                              if (isHome) {
                                setActiveNavTab('anasayfa');
                              } else if (isSponsors) {
                                setActiveNavTab('sponsorlar');
                              } else if (isVip) {
                                setActiveNavTab('vip');
                              } else if (page.url.startsWith('http')) {
                                window.open(page.url, '_blank', 'noopener,noreferrer');
                              } else if (page.url && page.url !== '#') {
                                try {
                                  window.location.hash = page.url.replace('/#', '#');
                                } catch {
                                  // Fallback
                                }
                              }
                            };

                            return (
                              <button
                                key={page.id}
                                onClick={handleClick}
                                style={isNavActive ? { backgroundColor: activePalette.hoverBg, color: activePalette.textColor, borderColor: activePalette.borderColor } : { color: activePalette.subtextColor }}
                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all border border-transparent text-left group ${
                                  isNavActive ? 'shadow-xs font-black' : 'hover:bg-slate-800/50 hover:text-white'
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  {getPageIcon(page.iconName, page.title)}
                                  <span className="truncate">{page.title}</span>
                                </div>
                                {page.url.startsWith('http') && (
                                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-sky-400 transition-colors shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </nav>
                      </div>
                    );
                  });
                })()
              ) : (
                /* FALLBACK DEFAULT STATIC SECTIONS IF NO PAGES ADDED */
                <>
                  <div className="space-y-2">
                    <div className="text-[10px] font-black tracking-widest uppercase text-slate-400 px-2">
                      HIZLI ERİŞİM
                    </div>
                    <nav className="space-y-1">
                      <button
                        onClick={() => {
                          setActiveNavTab('anasayfa');
                          setMobileMenuOpen(false);
                        }}
                        style={activeNavTab === 'anasayfa' ? { backgroundColor: activePalette.hoverBg, color: activePalette.textColor, borderColor: activePalette.borderColor } : { color: activePalette.subtextColor }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all border border-transparent ${
                          activeNavTab === 'anasayfa' ? 'shadow-xs font-black' : 'hover:opacity-80'
                        }`}
                      >
                        <Home className="w-4 h-4 opacity-80" />
                        <span>Anasayfa</span>
                      </button>

                      <button
                        onClick={() => {
                          setActiveNavTab('sponsorlar');
                          setMobileMenuOpen(false);
                        }}
                        style={activeNavTab === 'sponsorlar' ? { backgroundColor: activePalette.hoverBg, color: activePalette.textColor, borderColor: activePalette.borderColor } : { color: activePalette.subtextColor }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all border border-transparent ${
                          activeNavTab === 'sponsorlar' ? 'shadow-xs font-black' : 'hover:opacity-80'
                        }`}
                      >
                        <Star className="w-4 h-4 opacity-80" />
                        <span>Sponsorlar</span>
                      </button>

                      <button
                        onClick={() => {
                          setActiveNavTab('vip');
                          setMobileMenuOpen(false);
                        }}
                        style={activeNavTab === 'vip' ? { backgroundColor: activePalette.hoverBg, color: activePalette.textColor, borderColor: activePalette.borderColor } : { color: activePalette.subtextColor }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all border border-transparent ${
                          activeNavTab === 'vip' ? 'shadow-xs font-black' : 'hover:opacity-80'
                        }`}
                      >
                        <Crown className="w-4 h-4 opacity-80" />
                        <span>VIP Sponsorlar</span>
                      </button>
                    </nav>
                  </div>
                </>
              )}

              {/* RESMİ SOSYAL MEDYA KANALLARI SECTION (TOGGLE CONTROLLED VIA config.officialChannelsEnabled) */}
              {config.officialChannelsEnabled !== false && activeSocialLinks.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-[10px] font-bold tracking-wider uppercase text-slate-400 px-2 flex items-center justify-between">
                    <span>Resmi Kanallarımız</span>
                    <Share2 className="w-3 h-3 text-slate-400" />
                  </div>
                  <nav className="space-y-1 text-xs font-semibold">
                    {activeSocialLinks.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900/60 hover:bg-[#1f2b42] text-slate-200 hover:text-white border border-slate-800 hover:border-slate-700 transition-all text-left group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {getSocialIcon(social.platform)}
                          <span className="truncate">{social.title}</span>
                        </div>
                        <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-sky-400 transition-colors shrink-0" />
                      </a>
                    ))}
                  </nav>
                </div>
              )}

              {/* MOBİL UYGULAMA YAYINDA CARD */}
              <div className="pt-2 border-t border-slate-800">
                <div className="bg-gradient-to-b from-[#1c293e] to-[#121a28] border border-slate-700/80 rounded-xl p-3.5 shadow-md space-y-2.5 relative overflow-hidden group">
                  {/* Decorative glow background accent */}
                  <div className="absolute -right-3 -top-3 w-16 h-16 bg-rose-500/10 rounded-full blur-xl pointer-events-none" />

                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0 shadow-inner">
                      <Smartphone className="w-5 h-5 text-rose-400" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        <h5 className="font-black text-xs text-white uppercase tracking-wider truncate">
                          Mobil Uygulama
                        </h5>
                      </div>
                      <p className="text-[10px] text-rose-400 font-black tracking-wide mt-0.5">
                        YAYINDA!
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-snug font-medium">
                    Android & iOS uyumlu mobil uygulamamız ile kesintisiz erişin.
                  </p>

                  <button
                    onClick={() => alert('Mobil uygulama indirme bağlantısı başlatılıyor...')}
                    className="w-full py-2 px-3 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Uygulamayı İndir</span>
                  </button>
                </div>
              </div>

            </div>
          </aside>
        )}

        {/* CENTER MAIN CONTENT AREA */}
        <main className="flex-1 space-y-6 min-w-0">

          {/* DENEME BONUSLARI SLIDER SECTION (TOP OF MAIN PAGE) */}
          {config.topLeaderboardEnabled !== false && (
            <DenemeBonuslariSlider
              banners={banners}
              activePalette={activePalette}
              onBannerClick={onBannerClick}
            />
          )}

          {/* SEARCH RESULTS VIEW VS DEFAULT SECTIONS */}
          {searchQuery.trim() !== '' ? (
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-amber-400" />
                  <h2 className="text-base font-black text-white tracking-wide uppercase">
                    ARAMA SONUÇLARI
                  </h2>
                  <span className="text-xs text-slate-400 font-medium border-l border-slate-700 pl-2">
                    "{searchQuery}" ({filteredBanners.length} sonuç)
                  </span>
                </div>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-slate-400 hover:text-white transition-colors"
                >
                  Aramayı Temizle
                </button>
              </div>

              {filteredBanners.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {filteredBanners.map((banner) => {
                    const { amount, label } = getBonusDetails(banner);
                    const isHovered = hoveredCardId === banner.id;
                    return (
                      <div
                        key={banner.id}
                        onClick={() => onBannerClick(banner.id, banner.targetUrl)}
                        onMouseEnter={() => setHoveredCardId(banner.id)}
                        onMouseLeave={() => setHoveredCardId(null)}
                        style={{
                          backgroundColor: isHovered ? activePalette.hoverBg : activePalette.secondaryBg,
                          borderColor: activePalette.borderColor,
                        }}
                        className={`border rounded-2xl py-5 px-4 shadow-md transition-all cursor-pointer group flex flex-col items-center justify-center text-center gap-1.5 min-h-[120px] relative overflow-hidden ${getAnimationClass(banner.animation)}`}
                      >
                        {/* Brand Logo / Stylized Title */}
                        <div className="h-9 flex items-center justify-center">
                          {renderBrandLogo(banner)}
                        </div>

                        {/* Amount */}
                        <div className="text-[13px] font-black text-[#f94242] tracking-wide mt-1">
                          {amount}
                        </div>

                        {/* Label */}
                        <div className="text-[11px] font-black text-slate-100 tracking-wider uppercase">
                          {label}
                        </div>

                        {/* Direct Go Button */}
                        <button className="mt-1.5 px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white font-black text-[11px] rounded-xl shadow transition-transform group-hover:scale-105">
                          {banner.buttonText || 'SİTEYE GİT'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div 
                  style={{ backgroundColor: activePalette.cardBg, borderColor: activePalette.borderColor }}
                  className="py-12 text-center border rounded-2xl text-slate-400 text-xs"
                >
                  "{searchQuery}" aramanızla eşleşen sponsor bulunamadı.
                </div>
              )}
            </section>
          ) : (
            <>
              {/* 1. ANA SPONSORLAR SECTION */}
              {anaSponsors.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <h2 className="text-base font-black text-white tracking-wide uppercase">
                        ANA SPONSORLAR
                      </h2>
                    </div>
                  </div>

                  {/* Ana Sponsorlar Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {anaSponsors.map((banner) => {
                      const isCustomBg = banner.bgColor && (banner.bgColor.includes('gradient') || banner.bgColor.startsWith('#') || banner.bgColor.startsWith('rgb'));
                      const isHovered = hoveredCardId === banner.id;
                      return (
                        <div
                          key={banner.id}
                          onClick={() => onBannerClick(banner.id, banner.targetUrl)}
                          onMouseEnter={() => setHoveredCardId(banner.id)}
                          onMouseLeave={() => setHoveredCardId(null)}
                          className={`rounded-2xl p-4 shadow-lg transition-all cursor-pointer group relative overflow-hidden flex items-center justify-between gap-4 border ${getAnimationClass(banner.animation)}`}
                          style={
                            isCustomBg 
                              ? { background: banner.bgColor } 
                              : { 
                                  backgroundColor: isHovered ? activePalette.hoverBg : activePalette.cardBg, 
                                  borderColor: activePalette.borderColor 
                                }
                          }
                        >
                          <div className="flex items-center gap-3.5 min-w-0 relative z-10">
                            {/* Sponsor Logo Box */}
                            <div 
                              style={{ backgroundColor: activePalette.mainBg }}
                              className="px-3.5 py-2 h-14 min-w-[110px] max-w-[150px] rounded-xl flex items-center justify-center font-black text-slate-200 shrink-0 shadow-inner overflow-hidden border border-white/5"
                            >
                              {renderBrandLogo(banner)}
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-base font-black text-white tracking-wide truncate">{banner.title}</h3>
                              <p className="text-xs font-extrabold text-amber-400 mt-0.5 truncate">{banner.subtitle}</p>
                            </div>
                          </div>

                          {/* Red / Custom Offer Button */}
                          <button className="relative z-10 px-3.5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs rounded-xl shadow transition-transform group-hover:scale-105 shrink-0 flex items-center gap-1">
                            <span>{banner.buttonText || 'DENEME BONUSU'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 2. VIP SPONSORLAR SECTION */}
              {vipSponsors.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <h2 className="text-base font-black text-white tracking-wide uppercase">
                        VIP SPONSORLAR
                      </h2>
                    </div>
                  </div>

                  {/* VIP Sponsorlar Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {vipSponsors.map((banner) => {
                      const isCustomBg = banner.bgColor && (banner.bgColor.includes('gradient') || banner.bgColor.startsWith('#') || banner.bgColor.startsWith('rgb'));
                      const isHovered = hoveredCardId === banner.id;
                      return (
                        <div
                          key={banner.id}
                          onClick={() => onBannerClick(banner.id, banner.targetUrl)}
                          onMouseEnter={() => setHoveredCardId(banner.id)}
                          onMouseLeave={() => setHoveredCardId(null)}
                          className={`relative rounded-2xl p-4 shadow-md transition-all cursor-pointer group overflow-hidden flex flex-col justify-between gap-3 min-h-[125px] border ${getAnimationClass(banner.animation)}`}
                          style={
                            isCustomBg 
                              ? { background: banner.bgColor } 
                              : { 
                                  backgroundColor: isHovered ? activePalette.hoverBg : activePalette.cardBg, 
                                  borderColor: activePalette.borderColor 
                                }
                          }
                        >
                          <div
                            className="absolute inset-0 pointer-events-none rounded-2xl"
                            style={{ background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(168, 85, 247, 0.05) 50%, transparent 100%)' }}
                          />

                          <div className="relative z-10 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-3 min-w-0">
                              <div 
                                style={{ backgroundColor: activePalette.mainBg }}
                                className="px-3 py-1.5 h-12 min-w-[90px] max-w-[130px] rounded-xl flex items-center justify-center font-black text-sm text-slate-200 shrink-0 shadow-inner overflow-hidden border border-white/5"
                              >
                                {renderBrandLogo(banner)}
                              </div>
                              <div className="min-w-0">
                                <h3 className="text-sm font-black text-white tracking-wide truncate">{banner.title}</h3>
                                <p className="text-xs font-bold text-amber-400 mt-0.5 truncate">{banner.subtitle || banner.advertiserName}</p>
                              </div>
                            </div>
                            <span 
                              style={{ backgroundColor: activePalette.mainBg, color: activePalette.textColor }}
                              className="px-2 py-0.5 rounded text-[10px] font-black uppercase shrink-0 border border-white/10"
                            >
                              VIP
                            </span>
                          </div>

                          <div className="relative z-10 flex items-center justify-between pt-2 border-t border-slate-800/40 gap-2">
                            <span className="text-[11px] font-medium text-slate-400 truncate">
                              {banner.badgeText || 'VIP Özel Bonusu'}
                            </span>
                            <button className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs rounded-xl shadow transition-transform group-hover:scale-105 shrink-0 flex items-center gap-1">
                              <span>{banner.buttonText || 'VIP BONUS AL'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 3. GÜVENİLİR SPONSORLAR SECTION */}
              {guvenilirSponsors.length > 0 && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <h2 className="text-base font-black text-white tracking-wide uppercase">
                        GÜVENİLİR SPONSORLAR
                      </h2>
                    </div>
                  </div>

                  {/* 4-Columns Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {guvenilirSponsors.map((banner) => {
                      const { amount, label } = getBonusDetails(banner);
                      const isHovered = hoveredCardId === banner.id;
                      return (
                        <div
                          key={banner.id}
                          onClick={() => onBannerClick(banner.id, banner.targetUrl)}
                          onMouseEnter={() => setHoveredCardId(banner.id)}
                          onMouseLeave={() => setHoveredCardId(null)}
                          style={{
                            backgroundColor: isHovered ? activePalette.hoverBg : activePalette.secondaryBg,
                            borderColor: activePalette.borderColor,
                          }}
                          className={`border rounded-2xl py-5 px-4 shadow-md transition-all cursor-pointer group flex flex-col items-center justify-center text-center gap-1 min-h-[115px] relative overflow-hidden ${getAnimationClass(banner.animation)}`}
                        >
                          {/* Brand Logo / Stylized Title */}
                          <div className="h-9 flex items-center justify-center">
                            {renderBrandLogo(banner)}
                          </div>

                          {/* Amount in Red/Orange */}
                          <div className="text-[13px] font-black text-[#f94242] tracking-wide mt-1">
                            {amount}
                          </div>

                          {/* Label in White */}
                          <div className="text-[11px] font-black text-slate-100 tracking-wider uppercase">
                            {label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}

          {/* Mobile Right Skyscraper Banner View (visible on lg:hidden) */}
          {config.rightEnabled && (
            <div className="block lg:hidden">
              <RightSkyscraperBanner
                banners={banners}
                config={config}
                onBannerClick={onBannerClick}
                onOpenAddModal={() => onOpenAddModal('right_skyscraper')}
              />
            </div>
          )}



        </main>

        {/* RIGHT FIXED BANNER COLUMN */}
        {config.rightEnabled && (
          <aside
            className="hidden lg:block shrink-0 transition-all duration-300"
            style={{ width: `${config.rightWidth || 260}px` }}
          >
            <div className="sticky top-20 flex flex-col gap-3">
              {/* Sağ Sabit Banner Renderer Component */}
              <RightSkyscraperBanner
                banners={banners}
                config={config}
                onBannerClick={onBannerClick}
                onOpenAddModal={() => onOpenAddModal('right_skyscraper')}
              />
            </div>
          </aside>
        )}

      </div>

      {/* FOOTER */}
      {config.footerEnabled !== false && (
        <footer 
          style={{ backgroundColor: activePalette.cardBg, borderColor: activePalette.borderColor }}
          className="mt-auto border-t py-4 px-4 text-center text-xs text-slate-400 font-medium transition-colors duration-300"
        >
          <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold text-[11px]">
              18+
            </span>
            <span>
              18 yaşından küçüklerin erişimi yasaktır, bilinçli olun,{' '}
              <button
                onClick={onNavigateToAdmin}
                className="hover:text-slate-300 cursor-default focus:outline-none"
                title=""
              >
                2026 KODEX
              </button>
              . Tüm Hakları Saklıdır.
            </span>
          </div>
        </footer>
      )}

    </div>
  );
};
