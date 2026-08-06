import React, { useState } from 'react';
import { SlotConfig } from '../types';
import { THEME_PALETTES } from '../data/initialData';
import { Logo } from './Logo';
import { 
  Eye, 
  EyeOff, 
  Layout, 
  Sidebar, 
  PanelLeft, 
  PanelRight, 
  Maximize2, 
  Smartphone, 
  RotateCcw, 
  Check, 
  Info,
  Layers,
  Sparkles,
  Search,
  Send,
  Home,
  Star,
  Crown,
  Gift,
  HelpCircle,
  ShieldCheck,
  Globe
} from 'lucide-react';

interface ThemeDesktopMockupProps {
  config: SlotConfig;
  onUpdateConfig: (newConfig: SlotConfig) => void;
}

export const ThemeDesktopMockup: React.FC<ThemeDesktopMockupProps> = ({
  config,
  onUpdateConfig,
}) => {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const activePalette = THEME_PALETTES.find(p => p.id === config.themePaletteId) || THEME_PALETTES[0];

  // Helper toggle function
  const toggleSection = (key: keyof SlotConfig) => {
    onUpdateConfig({
      ...config,
      [key]: !config[key],
    });
  };

  const enableAll = () => {
    onUpdateConfig({
      ...config,
      headerEnabled: true,
      topLeaderboardEnabled: true,
      leftEnabled: true,
      mainGridEnabled: true,
      rightEnabled: true,
      mobileBottomStickyEnabled: true,
      footerEnabled: true,
    });
  };

  const disableAll = () => {
    onUpdateConfig({
      ...config,
      headerEnabled: false,
      topLeaderboardEnabled: false,
      leftEnabled: false,
      mainGridEnabled: false,
      rightEnabled: false,
      mobileBottomStickyEnabled: false,
      footerEnabled: false,
    });
  };

  const resetDefault = () => {
    onUpdateConfig({
      ...config,
      headerEnabled: true,
      topLeaderboardEnabled: true,
      leftEnabled: true,
      mainGridEnabled: true,
      rightEnabled: true,
      mobileBottomStickyEnabled: true,
      footerEnabled: true,
      leftWidth: 220,
      rightWidth: 260,
    });
  };

  // Calculate active sections count
  const sectionsList = [
    { key: 'headerEnabled', label: 'Header (Üst Bar)', icon: Layout, desc: 'Logo, sosyal medya, masaüstü/mobil arama ve iletişim butonları' },
    { key: 'topLeaderboardEnabled', label: 'Deneme Bonusları Slider', icon: Maximize2, desc: 'Ana sayfa üst alanında gösterilen interaktif sade bonus slider kartları' },
    { key: 'leftEnabled', label: 'Sol Sidebar', icon: PanelLeft, desc: 'Kategori menüsü, hızlı erişim ve mobil indirme kartı' },
    { key: 'mainGridEnabled', label: 'Ana İçerik', icon: Layers, desc: 'Sponsor vitrini, sponsor kartları gridi ve liste alanları' },
    { key: 'rightEnabled', label: 'Sağ Sidebar', icon: PanelRight, desc: 'Sağ sabit dikey kule (Skyscraper) banner alanı' },
    { key: 'mobileBottomStickyEnabled', label: 'Alt Banner', icon: Smartphone, desc: 'Sayfa altı yapışkan (sticky) teklif bandı' },
    { key: 'footerEnabled', label: 'Footer (Alt Bilgi)', icon: Sidebar, desc: '18+ yaş uyarısı, telif hakkı ve legal bağlantılar' },
  ];

  const activeCount = sectionsList.filter(s => config[s.key as keyof SlotConfig] !== false).length;

  return (
    <div className="space-y-6">
      {/* HEADER BAR FOR MOCKUP CONTROLS */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-white">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30">
              <Layout className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Canlı Tema & Bölüm Görünürlük Yönetimi</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-sky-500/20 text-sky-300 border border-sky-500/40">
                  {activeCount} / {sectionsList.length} Bölüm Aktif
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Aşağıdaki masaüstü mockup üzerinden istediğiniz bölüme tıklayarak görünürlüğünü anlık yönetebilirsiniz.
              </p>
            </div>
          </div>
        </div>

        {/* QUICK ACTION BUTTONS */}
        <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
          <button
            onClick={enableAll}
            className="px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Tümünü Göster</span>
          </button>

          <button
            onClick={disableAll}
            className="px-3 py-1.5 bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border border-rose-500/40 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <EyeOff className="w-3.5 h-3.5" />
            <span>Tümünü Gizle</span>
          </button>

          <button
            onClick={resetDefault}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            title="Varsayılan Düzene Sıfırla"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Sıfırla</span>
          </button>
        </div>
      </div>

      {/* MOCKUP CONTAINER - DESKTOP MONITOR FRAME */}
      <div className="bg-[#0b0f19] border border-slate-800 rounded-3xl p-3 sm:p-5 shadow-2xl space-y-3 relative overflow-hidden">
        
        {/* TOP BROWSER WINDOW CONTROL BAR */}
        <div className="bg-[#141c2e] border border-slate-800/90 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 shadow-inner">
          {/* WINDOW DOTS */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block shadow-xs" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block shadow-xs" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block shadow-xs" />
          </div>

          {/* SIMULATED URL ADDRESS BAR */}
          <div className="flex-1 max-w-md mx-auto bg-[#0d1320] border border-slate-700/60 rounded-xl px-3 py-1 text-center text-[11px] font-mono text-slate-300 flex items-center justify-center gap-2 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="truncate">https://adbanner.hub (Masaüstü Canlı Önizleme)</span>
          </div>

          {/* RIGHT BADGE */}
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-sky-400 bg-sky-950/60 border border-sky-800/60 px-2.5 py-1 rounded-lg">
            <Sparkles className="w-3 h-3" />
            <span>Masaüstü Teması</span>
          </div>
        </div>

        {/* REALISTIC LIVE THEME MOCKUP CANVAS */}
        <div 
          style={{ backgroundColor: '#0f172a' }}
          className="border border-slate-800 rounded-2xl p-3 sm:p-4 font-sans space-y-3 relative min-h-[580px] overflow-hidden select-none transition-colors duration-300"
        >
          
          {/* 1. HEADER SECTION MOCKUP */}
          <div
            onClick={() => toggleSection('headerEnabled')}
            onMouseEnter={() => setHoveredSection('headerEnabled')}
            onMouseLeave={() => setHoveredSection(null)}
            className={`relative rounded-xl transition-all cursor-pointer border-2 ${
              config.headerEnabled !== false
                ? 'bg-[#182234] border-slate-700 hover:border-slate-500 shadow-xs'
                : 'bg-[#0f172a]/60 border-dashed border-slate-800 opacity-50 hover:opacity-100'
            }`}
          >
            {/* Hover & Active Tooltip Badge */}
            <div className="absolute top-1.5 left-2 z-20 flex items-center gap-1.5 bg-[#0f172a]/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-medium">
              <span className={`w-2 h-2 rounded-full ${config.headerEnabled !== false ? 'bg-emerald-400' : 'bg-slate-500'}`} />
              <span className="text-slate-200">Header (Üst Bar)</span>
              <span className={`ml-1 text-[9px] ${config.headerEnabled !== false ? 'text-emerald-400' : 'text-slate-400'}`}>
                {config.headerEnabled !== false ? '✓ Açık' : '✗ Kapalı'}
              </span>
            </div>

            {config.headerEnabled !== false ? (
              <div className="p-3 pt-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Logo 
                    height={26} 
                    logoUrl={config.logoUrl} 
                    logoText={config.logoText} 
                    logoType={config.logoType} 
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-[#1e293b] border border-slate-700 text-slate-200 text-[10px] font-semibold rounded-lg flex items-center gap-1">
                    <Send className="w-3 h-3 text-slate-400" />
                    <span>Telegram</span>
                  </span>
                  <div className="w-6 h-6 rounded-lg bg-[#1e293b] border border-slate-700 flex items-center justify-center text-slate-400 text-xs">
                    •••
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-4 pt-7 text-center text-xs font-medium text-slate-500 flex items-center justify-center gap-2">
                <EyeOff className="w-4 h-4 text-slate-500" />
                <span>Header Bar Gizlendi</span>
              </div>
            )}
          </div>

          {/* MAIN GRID & SIDEBARS LAYOUT ROW */}
          <div className="flex gap-3 relative min-h-[380px]">
            
            {/* 2. SOL SIDEBAR MOCKUP */}
            <div
              onClick={() => toggleSection('leftEnabled')}
              onMouseEnter={() => setHoveredSection('leftEnabled')}
              onMouseLeave={() => setHoveredSection(null)}
              className={`relative shrink-0 rounded-xl transition-all cursor-pointer border-2 ${
                config.leftEnabled !== false
                  ? 'w-48 bg-[#182234] border-slate-700 hover:border-slate-500 shadow-xs'
                  : 'w-24 bg-[#0f172a]/60 border-dashed border-slate-800 opacity-50 hover:opacity-100'
              }`}
            >
              <div className="absolute top-1.5 left-2 z-20 flex items-center gap-1.5 bg-[#0f172a]/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-medium">
                <span className={`w-2 h-2 rounded-full ${config.leftEnabled !== false ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                <span className="text-slate-200">Sol Sidebar</span>
              </div>

              {config.leftEnabled !== false ? (
                <div className="p-3 pt-7 space-y-3">
                  <div className="space-y-1">
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 block">Hızlı Erişim</span>
                    <div className="p-1.5 bg-[#1e293b] text-slate-200 rounded-lg text-[10px] font-medium flex items-center gap-1.5 border border-slate-700/60">
                      <Home className="w-3 h-3 text-slate-400" />
                      <span>Anasayfa</span>
                    </div>
                    <div className="p-1.5 bg-[#141d2c] hover:bg-[#1e293b] text-slate-300 rounded-lg text-[10px] font-medium flex items-center gap-1.5 border border-slate-800">
                      <Star className="w-3 h-3 text-slate-400" />
                      <span>Sponsorlar</span>
                    </div>
                    <div className="p-1.5 bg-[#141d2c] hover:bg-[#1e293b] text-slate-300 rounded-lg text-[10px] font-medium flex items-center gap-1.5 border border-slate-800">
                      <Crown className="w-3 h-3 text-slate-400" />
                      <span>VIP Sponsorlar</span>
                    </div>
                  </div>

                  <div className="space-y-1 pt-1 border-t border-slate-800">
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 block">Destek</span>
                    <div className="p-1.5 bg-[#141d2c] hover:bg-[#1e293b] text-slate-300 rounded-lg text-[10px] flex items-center gap-1.5 border border-slate-800">
                      <Gift className="w-3 h-3 text-slate-400" />
                      <span>Bonuslar</span>
                    </div>
                  </div>

                  <div className="p-2 bg-[#1f2b42] border border-slate-700/80 rounded-lg text-[9px] text-center font-medium text-slate-300 space-y-1">
                    <span className="text-slate-400 block">📱 Mobil Uygulama</span>
                    <div className="py-1 bg-[#182234] hover:bg-[#202d44] text-slate-200 rounded font-semibold border border-slate-700">İndir</div>
                  </div>
                </div>
              ) : (
                <div className="p-2 pt-8 text-center text-[10px] font-medium text-slate-500 space-y-1">
                  <EyeOff className="w-4 h-4 mx-auto text-slate-500" />
                  <span>Sol Menü Gizlendi</span>
                </div>
              )}
            </div>

            {/* CENTER COLUMN: TOP LEADERBOARD + MAIN GRID */}
            <div className="flex-1 space-y-3 min-w-0">
              
              {/* 3. DENEME BONUSLARI SLIDER MOCKUP */}
              <div
                onClick={() => toggleSection('topLeaderboardEnabled')}
                onMouseEnter={() => setHoveredSection('topLeaderboardEnabled')}
                onMouseLeave={() => setHoveredSection(null)}
                className={`relative rounded-xl transition-all cursor-pointer border-2 ${
                  config.topLeaderboardEnabled !== false
                    ? 'bg-[#182234] border-slate-700 hover:border-slate-500 shadow-xs'
                    : 'bg-[#0f172a]/60 border-dashed border-slate-800 opacity-50 hover:opacity-100'
                }`}
              >
                <div className="absolute top-1.5 left-2 z-20 flex items-center gap-1.5 bg-[#0f172a]/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-medium">
                  <span className={`w-2 h-2 rounded-full ${config.topLeaderboardEnabled !== false ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                  <span className="text-slate-200">Deneme Bonusları Slider</span>
                </div>

                {config.topLeaderboardEnabled !== false ? (
                  <div className="p-2.5 pt-6 grid grid-cols-3 gap-2">
                    <div className="p-2 bg-[#1f2b42] border border-slate-700/80 rounded-lg text-center space-y-1">
                      <div className="text-[10px] font-semibold text-slate-200 truncate">MARSBAHİS</div>
                      <div className="text-[9px] text-slate-400">100 TL DENEME BONUSU</div>
                      <div className="py-0.5 bg-[#182234] text-[8px] font-medium text-slate-300 rounded border border-slate-700">BONUS AL</div>
                    </div>
                    <div className="p-2 bg-[#1f2b42] border border-slate-700/80 rounded-lg text-center space-y-1">
                      <div className="text-[10px] font-semibold text-slate-200 truncate">STAKE</div>
                      <div className="text-[9px] text-slate-400">250 FREESPİN</div>
                      <div className="py-0.5 bg-[#182234] text-[8px] font-medium text-slate-300 rounded border border-slate-700">BONUS AL</div>
                    </div>
                    <div className="p-2 bg-[#1f2b42] border border-slate-700/80 rounded-lg text-center space-y-1">
                      <div className="text-[10px] font-semibold text-slate-200 truncate">PASHAGAMING</div>
                      <div className="text-[9px] text-slate-400">500 TL DENEME BONUSU</div>
                      <div className="py-0.5 bg-[#182234] text-[8px] font-medium text-slate-300 rounded border border-slate-700">BONUS AL</div>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 pt-6 text-center text-xs font-medium text-slate-500 flex items-center justify-center gap-2">
                    <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                    <span>Slider Gizlendi</span>
                  </div>
                )}
              </div>

              {/* 4. ANA İÇERİK (SPONSOR VİTRİNİ & GRID) MOCKUP */}
              <div
                onClick={() => toggleSection('mainGridEnabled')}
                onMouseEnter={() => setHoveredSection('mainGridEnabled')}
                onMouseLeave={() => setHoveredSection(null)}
                className={`relative rounded-xl transition-all cursor-pointer border-2 min-h-[280px] ${
                  config.mainGridEnabled !== false
                    ? 'bg-[#182234] border-slate-700 hover:border-slate-500 shadow-xs'
                    : 'bg-[#0f172a]/60 border-dashed border-slate-800 opacity-50 hover:opacity-100'
                }`}
              >
                <div className="absolute top-1.5 left-2 z-20 flex items-center gap-1.5 bg-[#0f172a]/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-medium">
                  <span className={`w-2 h-2 rounded-full ${config.mainGridEnabled !== false ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                  <span className="text-slate-200">Ana İçerik (Sponsor Vitrini)</span>
                </div>

                {config.mainGridEnabled !== false ? (
                  <div className="p-3 pt-7 space-y-3">
                    {/* Simulated Search bar */}
                    <div className="p-1.5 bg-[#111723] border border-slate-700/80 rounded-lg flex items-center gap-2 text-[10px] text-slate-400">
                      <Search className="w-3 h-3 text-slate-400" />
                      <span>Sponsorlarda ara...</span>
                    </div>

                    {/* Ana Sponsorlar Row */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider">Ana Sponsorlar</span>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 bg-[#1f2b42] border border-slate-700/80 rounded-lg flex items-center justify-between">
                          <span className="font-semibold text-[10px] text-slate-200">MARSBAHİS</span>
                          <span className="px-1.5 py-0.5 bg-[#182234] text-[9px] font-medium text-slate-300 border border-slate-700 rounded">
                            BONUS
                          </span>
                        </div>
                        <div className="p-2 bg-[#1f2b42] border border-slate-700/80 rounded-lg flex items-center justify-between">
                          <span className="font-semibold text-[10px] text-slate-200">STAKE</span>
                          <span className="px-1.5 py-0.5 bg-[#182234] text-[9px] font-medium text-slate-300 border border-slate-700 rounded">
                            BONUS
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Güvenilir Sponsorlar Grid */}
                    <div className="space-y-1 pt-1">
                      <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wider">Güvenilir Sponsorlar</span>
                      <div className="grid grid-cols-4 gap-1.5">
                        {['Pashagaming', 'Megabahis', 'Royalcasino', 'Tipobet'].map((brand, idx) => (
                          <div key={idx} className="p-1.5 bg-[#1f2b42] border border-slate-700/80 rounded-lg text-center">
                            <div className="text-[9px] font-medium text-slate-200 truncate">{brand}</div>
                            <div className="text-[8px] text-slate-400 mt-0.5">500 TL</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 pt-16 text-center text-xs font-medium text-slate-500 flex flex-col items-center justify-center gap-2">
                    <EyeOff className="w-6 h-6 text-slate-500" />
                    <span>Ana İçerik & Sponsor Vitrini Gizlendi</span>
                  </div>
                )}
              </div>

            </div>

            {/* 5. SAĞ SIDEBAR (KULE BANNER) MOCKUP */}
            <div
              onClick={() => toggleSection('rightEnabled')}
              onMouseEnter={() => setHoveredSection('rightEnabled')}
              onMouseLeave={() => setHoveredSection(null)}
              className={`relative shrink-0 rounded-xl transition-all cursor-pointer border-2 ${
                config.rightEnabled !== false
                  ? 'w-40 bg-[#182234] border-slate-700 hover:border-slate-500 shadow-xs'
                  : 'w-20 bg-[#0f172a]/60 border-dashed border-slate-800 opacity-50 hover:opacity-100'
              }`}
            >
              <div className="absolute top-1.5 left-2 z-20 flex items-center gap-1.5 bg-[#0f172a]/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-medium">
                <span className={`w-2 h-2 rounded-full ${config.rightEnabled !== false ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                <span className="text-slate-200">Sağ Sidebar</span>
              </div>

              {config.rightEnabled !== false ? (
                <div className="p-2.5 pt-7 space-y-2 text-center">
                  <div className="p-2 bg-[#1f2b42] border border-slate-700/80 rounded-lg space-y-2 min-h-[220px] flex flex-col items-center justify-center">
                    <span className="px-1.5 py-0.5 bg-[#182234] border border-slate-700 text-slate-400 font-semibold text-[8px] rounded uppercase">
                      KULE BANNER
                    </span>
                    <span className="font-semibold text-xs text-slate-200">PASHAGAMING</span>
                    <span className="text-[9px] text-slate-400">%100 HOŞGELDİN</span>
                    <button className="w-full py-1 bg-[#182234] text-slate-300 text-[9px] font-medium border border-slate-700 rounded">
                      SİTEYE GİT
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-2 pt-8 text-center text-[10px] font-medium text-slate-500 space-y-1">
                  <EyeOff className="w-4 h-4 mx-auto text-slate-500" />
                  <span>Kule Gizlendi</span>
                </div>
              )}
            </div>

          </div>

          {/* 6. ALT BANNER (MOBİL / YAPIŞKAN STICKY) MOCKUP */}
          <div
            onClick={() => toggleSection('mobileBottomStickyEnabled')}
            onMouseEnter={() => setHoveredSection('mobileBottomStickyEnabled')}
            onMouseLeave={() => setHoveredSection(null)}
            className={`relative rounded-xl transition-all cursor-pointer border-2 ${
              config.mobileBottomStickyEnabled !== false
                ? 'bg-[#182234] border-slate-700 hover:border-slate-500 shadow-xs'
                : 'bg-[#0f172a]/60 border-dashed border-slate-800 opacity-50 hover:opacity-100'
            }`}
          >
            <div className="absolute top-1.5 left-2 z-20 flex items-center gap-1.5 bg-[#0f172a]/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-medium">
              <span className={`w-2 h-2 rounded-full ${config.mobileBottomStickyEnabled !== false ? 'bg-emerald-400' : 'bg-slate-500'}`} />
              <span className="text-slate-200">Alt Banner (Sticky Band)</span>
            </div>

            {config.mobileBottomStickyEnabled !== false ? (
              <div className="p-2.5 pt-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-[#1f2b42] text-slate-300 border border-slate-700 font-semibold text-[9px] rounded">
                    ÖZEL FIRSAT
                  </span>
                  <span className="text-xs text-slate-200">Mobil Yapışkan Sponsor Bonusu</span>
                </div>
                <button className="px-3 py-1 bg-[#1f2b42] text-slate-200 border border-slate-700 font-medium text-[10px] rounded-lg">
                  HEMEN AL
                </button>
              </div>
            ) : (
              <div className="p-2.5 pt-6 text-center text-xs font-medium text-slate-500 flex items-center justify-center gap-2">
                <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                <span>Alt Banner Gizlendi</span>
              </div>
            )}
          </div>

          {/* 7. FOOTER SECTION MOCKUP */}
          <div
            onClick={() => toggleSection('footerEnabled')}
            onMouseEnter={() => setHoveredSection('footerEnabled')}
            onMouseLeave={() => setHoveredSection(null)}
            className={`relative rounded-xl transition-all cursor-pointer border-2 ${
              config.footerEnabled !== false
                ? 'bg-[#182234] border-slate-700 hover:border-slate-500 shadow-xs'
                : 'bg-[#0f172a]/60 border-dashed border-slate-800 opacity-50 hover:opacity-100'
            }`}
          >
            <div className="absolute top-1.5 left-2 z-20 flex items-center gap-1.5 bg-[#0f172a]/95 backdrop-blur-md px-2 py-0.5 rounded-md border border-slate-700 text-[10px] font-medium">
              <span className={`w-2 h-2 rounded-full ${config.footerEnabled !== false ? 'bg-emerald-400' : 'bg-slate-500'}`} />
              <span className="text-slate-200">Footer (Alt Bilgi)</span>
            </div>

            {config.footerEnabled !== false ? (
              <div className="p-2.5 pt-6 text-center text-[10px] font-normal text-slate-400 flex items-center justify-center gap-2">
                <span className="px-1.5 py-0.2 bg-slate-800 text-slate-400 border border-slate-700 font-medium rounded text-[9px]">18+</span>
                <span>18 yaşından küçüklerin erişimi yasaktır. AdBanner Hub © 2026. Tüm Hakları Saklıdır.</span>
              </div>
            ) : (
              <div className="p-2.5 pt-6 text-center text-xs font-medium text-slate-500 flex items-center justify-center gap-2">
                <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                <span>Footer Gizlendi</span>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* INDIVIDUAL SECTION SWITCH CARDS GRID */}
      <div className="space-y-3 pt-2">
        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-600" />
          <span>Bölüm Görünürlük Ayarları ve Switch Kontrolleri</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {sectionsList.map((sec) => {
            const Icon = sec.icon;
            const isEnabled = config[sec.key as keyof SlotConfig] !== false;

            return (
              <div
                key={sec.key}
                onClick={() => toggleSection(sec.key as keyof SlotConfig)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  isEnabled
                    ? 'bg-white border-slate-200 hover:border-sky-300 shadow-xs'
                    : 'bg-slate-50 border-slate-200/80 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`p-1.5 rounded-lg ${isEnabled ? 'bg-sky-50 text-sky-600' : 'bg-slate-200 text-slate-500'}`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-bold text-slate-900">{sec.label}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-tight">{sec.desc}</p>
                </div>

                {/* IOS STYLE TOGGLE SWITCH */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSection(sec.key as keyof SlotConfig);
                  }}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    isEnabled ? 'bg-sky-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      isEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
