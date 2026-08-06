import React, { useState, useEffect } from 'react';
import { Banner, SlotConfig, SocialLink, SidebarPage } from '../types';
import { THEME_PALETTES } from '../data/initialData';
import { AdManagerConsole } from './AdManagerConsole';
import { SocialLinksManager } from './SocialLinksManager';
import { SidebarPagesManager } from './SidebarPagesManager';
import { AdAnalyticsDashboard } from './AdAnalyticsDashboard';
import { ThemeDesktopMockup } from './ThemeDesktopMockup';
import { AppLogoSettings } from './AppLogoSettings';
import { Logo } from './Logo';
import { supabase } from '../lib/supabaseClient';
import { 
  ShieldCheck, 
  ArrowLeft, 
  RotateCcw, 
  Plus,
  Eye,
  EyeOff,
  Lock,
  User,
  KeyRound,
  LogOut,
  AlertCircle,
  Share2,
  Layers,
  BarChart2,
  PanelLeft,
  Home,
  ChevronsUpDown,
  Sparkles,
  X,
  Users,
  Palette,
  FileText,
  ChevronDown,
  Check,
  Globe,
  Settings,
  Shield,
  Bell,
  Crown,
  Star,
  Smartphone,
  Sliders,
  Pencil,
  Search
} from 'lucide-react';

interface AdminPageViewProps {
  banners: Banner[];
  config: SlotConfig;
  socialLinks: SocialLink[];
  sidebarPages?: SidebarPage[];
  onUpdateConfig: (newConfig: SlotConfig) => void;
  onOpenAddModal: (tier?: 'ana' | 'vip' | 'guvenilir') => void;
  onOpenEditModal: (banner: Banner) => void;
  onDeleteBanner: (id: string) => void;
  onToggleActive: (id: string) => void;
  onUpdateBanner?: (bannerId: string, updatedFields: Partial<Banner>) => void;
  onResetData: () => void;
  onBackToShowcase: () => void;
  onAddSocialLink: (link: Omit<SocialLink, 'id'>) => void;
  onUpdateSocialLink: (id: string, updated: Partial<SocialLink>) => void;
  onDeleteSocialLink: (id: string) => void;
  onToggleSocialLinkActive: (id: string) => void;
  onResetSocials?: () => void;
  onAddSidebarPage?: (page: Omit<SidebarPage, 'id'>) => void;
  onUpdateSidebarPage?: (id: string, updated: Partial<SidebarPage>) => void;
  onDeleteSidebarPage?: (id: string) => void;
  onToggleSidebarPageActive?: (id: string) => void;
}

interface SidebarNavItemProps {
  icon: React.ReactNode;
  label: string;
  badge?: string | number;
  active: boolean;
  collapsed: boolean;
  onClick: () => void;
}

const SidebarNavItem: React.FC<SidebarNavItemProps> = ({
  icon,
  label,
  badge,
  active,
  collapsed,
  onClick,
}) => {
  return (
    <div className="relative group">
      <button
        type="button"
        onClick={onClick}
        className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center transition-all ${
          collapsed ? 'justify-center px-0' : 'justify-between px-3'
        } ${
          active
            ? 'bg-slate-100 text-slate-900 font-bold shadow-2xs'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="shrink-0">{icon}</div>
          {!collapsed && <span className="truncate">{label}</span>}
        </div>
        {!collapsed && badge !== undefined && (
          <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200">
            {badge}
          </span>
        )}
      </button>

      {/* Tooltip on hover for collapsed desktop mode */}
      {collapsed && (
        <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 hidden md:flex items-center gap-2">
          <span>{label}</span>
          {badge !== undefined && (
            <span className="bg-slate-800 text-slate-300 text-[10px] px-1.5 py-0.5 rounded font-bold">
              {badge}
            </span>
          )}
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-slate-900" />
        </div>
      )}
    </div>
  );
};

export const AdminPageView: React.FC<AdminPageViewProps> = ({
  banners,
  config,
  socialLinks,
  sidebarPages = [],
  onUpdateConfig,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteBanner,
  onToggleActive,
  onUpdateBanner,
  onResetData,
  onBackToShowcase,
  onAddSocialLink,
  onUpdateSocialLink,
  onDeleteSocialLink,
  onToggleSocialLinkActive,
  onResetSocials,
  onAddSidebarPage = () => {},
  onUpdateSidebarPage = () => {},
  onDeleteSidebarPage = () => {},
  onToggleSidebarPageActive = () => {},
}) => {
  type WorkspaceModule = 'sponsors_module' | 'users_module' | 'theme_module' | 'pages_module' | 'settings_module';
  type AdminTab = 
    | 'sponsors' | 'analytics' | 'social'
    | 'users-list' | 'users-roles' | 'users-logs'
    | 'theme-general' | 'theme-banner-config' | 'theme-colors'
    | 'pages-list' | 'pages-seo' | 'pages-menu'
    | 'settings-general' | 'settings-security' | 'settings-notifications';

  const [selectedModule, setSelectedModule] = useState<WorkspaceModule>('sponsors_module');
  const [activeTab, setActiveTab] = useState<AdminTab>('sponsors');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [placementSearchTerm, setPlacementSearchTerm] = useState('');
  const [placementFilter, setPlacementFilter] = useState<string>('all');

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Gerçek Supabase Auth oturumunu kontrol et ve değişiklikleri dinle
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setIsAuthenticated(!!data.session);
      setAuthChecked(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoggingIn(false);
    if (error) {
      setLoginError('E-posta veya şifre hatalı!');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onBackToShowcase();
  };

  // Oturum kontrolü tamamlanana kadar bekleme ekranı
  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center text-slate-500 text-sm font-medium">
        Oturum kontrol ediliyor…
      </div>
    );
  }

  // If not authenticated, render the secure login screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col justify-center items-center p-4 relative overflow-hidden">
        <div className="w-full max-w-md bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xl relative z-10 space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center mb-2">
              <Logo 
                height={42} 
                logoUrl={config.logoUrl} 
                logoText={config.logoText} 
                logoType={config.logoType} 
              />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              <span>GÜVENLİ ADMİN GİRİŞİ</span>
            </div>
            <p className="text-xs text-slate-500">
              Yönetim paneline erişmek için oturum açın
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-3 text-rose-700 text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                E-posta
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@siteniz.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600 transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Şifre
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600 transition-all font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-2.5 bg-[#0284c7] hover:bg-[#0369a1] disabled:opacity-60 text-white font-bold text-xs rounded-xl shadow transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{loggingIn ? 'GİRİŞ YAPILIYOR…' : 'GİRİŞ YAP'}</span>
            </button>
          </form>

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={onBackToShowcase}
              className="text-xs text-slate-500 hover:text-slate-900 transition-colors inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Ana Sayfaya Dön</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans flex flex-col md:flex-row relative">
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)} 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden"
          aria-hidden="true"
        />
      )}

      {/* SIDEBAR NAVIGATION (Fixed/Overlay on Mobile, Collapsible Sticky on Desktop) */}
      <aside 
        className={`
          fixed inset-y-0 left-0 z-50 bg-white border-r border-slate-200/90 flex flex-col h-screen shrink-0 shadow-2xl transition-all duration-200 ease-in-out
          md:sticky md:top-0 md:z-20 md:shadow-none md:translate-x-0
          ${sidebarOpen ? 'w-64 translate-x-0' : '-translate-x-full md:w-[68px]'}
        `}
      >
        {/* Workspace Dropdown Switcher */}
        <div className="relative p-3 border-b border-slate-100">
          {sidebarOpen ? (
            <div className="flex items-center justify-between gap-1.5">
              <button
                type="button"
                onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                className="p-2 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between cursor-pointer hover:bg-slate-100/70 transition-colors flex-1 min-w-0"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0">
                    {selectedModule === 'sponsors_module' ? 'S' : selectedModule === 'users_module' ? 'K' : selectedModule === 'theme_module' ? 'T' : selectedModule === 'pages_module' ? 'P' : 'A'}
                  </div>
                  <div className="text-left min-w-0">
                    <span className="text-xs font-bold text-slate-800 truncate block">
                      {selectedModule === 'sponsors_module' && 'Sponsor Reklam'}
                      {selectedModule === 'users_module' && 'Kullanıcılar'}
                      {selectedModule === 'theme_module' && 'Tema Yönetimi'}
                      {selectedModule === 'pages_module' && 'Sayfalar'}
                      {selectedModule === 'settings_module' && 'Ayarlar'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium block">Yönetim Modülü</span>
                  </div>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${workspaceMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 md:hidden shrink-0"
                title="Kapat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="relative group">
                <button
                  type="button"
                  onClick={() => setWorkspaceMenuOpen(!workspaceMenuOpen)}
                  className="w-10 h-10 bg-slate-900 text-white font-black text-xs rounded-xl flex items-center justify-center hover:bg-slate-800 transition-colors shadow-2xs"
                >
                  {selectedModule === 'sponsors_module' ? 'S' : selectedModule === 'users_module' ? 'K' : selectedModule === 'theme_module' ? 'T' : selectedModule === 'pages_module' ? 'P' : 'A'}
                </button>

                {/* Tooltip on hover when collapsed */}
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 hidden md:flex items-center gap-1.5">
                  <span>Modül: {
                    selectedModule === 'sponsors_module' ? 'Sponsor Reklam' :
                    selectedModule === 'users_module' ? 'Kullanıcılar' :
                    selectedModule === 'theme_module' ? 'Tema Yönetimi' :
                    selectedModule === 'pages_module' ? 'Sayfalar' : 'Ayarlar'
                  }</span>
                  <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-slate-900" />
                </div>
              </div>
            </div>
          )}

          {/* Dropdown Menu when clicking Workspace Selector */}
          {workspaceMenuOpen && (
            <div className={`absolute top-full ${sidebarOpen ? 'left-3.5 right-3.5' : 'left-2 w-56'} mt-1 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 py-1.5 overflow-hidden animate-in fade-in zoom-in-95`}>
              <div className="px-3 py-1.5 border-b border-slate-100">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Yönetim Modülü Seçin</span>
              </div>
              <button
                onClick={() => {
                  setSelectedModule('sponsors_module');
                  setActiveTab('sponsors');
                  setWorkspaceMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-slate-50 transition-colors ${selectedModule === 'sponsors_module' ? 'text-sky-700 bg-sky-50 font-bold' : 'text-slate-700'}`}
              >
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-slate-500" />
                  <span>Sponsor Reklam</span>
                </div>
                {selectedModule === 'sponsors_module' && <Check className="w-3.5 h-3.5 text-sky-600" />}
              </button>

              <button
                onClick={() => {
                  setSelectedModule('users_module');
                  setActiveTab('users-list');
                  setWorkspaceMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-slate-50 transition-colors ${selectedModule === 'users_module' ? 'text-sky-700 bg-sky-50 font-bold' : 'text-slate-700'}`}
              >
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-500" />
                  <span>Kullanıcılar</span>
                </div>
                {selectedModule === 'users_module' && <Check className="w-3.5 h-3.5 text-sky-600" />}
              </button>

              <button
                onClick={() => {
                  setSelectedModule('theme_module');
                  setActiveTab('theme-general');
                  setWorkspaceMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-slate-50 transition-colors ${selectedModule === 'theme_module' ? 'text-sky-700 bg-sky-50 font-bold' : 'text-slate-700'}`}
              >
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-slate-500" />
                  <span>Tema Yönetimi</span>
                </div>
                {selectedModule === 'theme_module' && <Check className="w-3.5 h-3.5 text-sky-600" />}
              </button>

              <button
                onClick={() => {
                  setSelectedModule('pages_module');
                  setActiveTab('pages-list');
                  setWorkspaceMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-slate-50 transition-colors ${selectedModule === 'pages_module' ? 'text-sky-700 bg-sky-50 font-bold' : 'text-slate-700'}`}
              >
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-slate-500" />
                  <span>Sayfalar</span>
                </div>
                {selectedModule === 'pages_module' && <Check className="w-3.5 h-3.5 text-sky-600" />}
              </button>

              <button
                onClick={() => {
                  setSelectedModule('settings_module');
                  setActiveTab('settings-general');
                  setWorkspaceMenuOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between hover:bg-slate-50 transition-colors ${selectedModule === 'settings_module' ? 'text-sky-700 bg-sky-50 font-bold' : 'text-slate-700'}`}
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-slate-500" />
                  <span>Ayarlar</span>
                </div>
                {selectedModule === 'settings_module' && <Check className="w-3.5 h-3.5 text-sky-600" />}
              </button>
            </div>
          )}
        </div>

        {/* Section Header */}
        <div className="px-3 pt-4 pb-2">
          {sidebarOpen ? (
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block truncate">
              {selectedModule === 'sponsors_module' && 'SPONSOR REKLAM SAYFALARI'}
              {selectedModule === 'users_module' && 'KULLANICI SAYFALARI'}
              {selectedModule === 'theme_module' && 'TEMA SAYFALARI'}
              {selectedModule === 'pages_module' && 'SAYFA YÖNETİMİ'}
              {selectedModule === 'settings_module' && 'SİSTEM AYARLARI'}
            </span>
          ) : (
            <div className="flex justify-center">
              <div className="w-5 h-0.5 bg-slate-200 rounded-full" />
            </div>
          )}
        </div>

        {/* Dynamic Navigation Items per Selected Module */}
        <nav className={`px-2.5 space-y-1.5 flex-1 ${sidebarOpen ? 'overflow-y-auto' : 'overflow-visible'}`}>
          {/* SPONSOR REKLAM SUB-PAGES */}
          {selectedModule === 'sponsors_module' && (
            <>
              <SidebarNavItem
                icon={<Layers className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Sponsorlar"
                badge={banners.length}
                active={activeTab === 'sponsors'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('sponsors');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<BarChart2 className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Veri Analizi"
                active={activeTab === 'analytics'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('analytics');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Share2 className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Sosyal Medya"
                badge={socialLinks.length}
                active={activeTab === 'social'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('social');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />
            </>
          )}

          {/* KULLANICILAR SUB-PAGES */}
          {selectedModule === 'users_module' && (
            <>
              <SidebarNavItem
                icon={<Users className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Kullanıcı Listesi"
                badge={1}
                active={activeTab === 'users-list'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('users-list');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Shield className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Roller & Yetkiler"
                active={activeTab === 'users-roles'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('users-roles');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Sparkles className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Oturum Günlükleri"
                active={activeTab === 'users-logs'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('users-logs');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />
            </>
          )}

          {/* TEMA YÖNETİMİ SUB-PAGES */}
          {selectedModule === 'theme_module' && (
            <>
              <SidebarNavItem
                icon={<Palette className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Genel Görünüm"
                active={activeTab === 'theme-general'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('theme-general');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Settings className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Kule & Reklam Ayarları"
                active={activeTab === 'theme-banner-config'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('theme-banner-config');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Sparkles className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Renk Paleti"
                active={activeTab === 'theme-colors'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('theme-colors');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />
            </>
          )}

          {/* SAYFALAR SUB-PAGES */}
          {selectedModule === 'pages_module' && (
            <>
              <SidebarNavItem
                icon={<FileText className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Sayfa Listesi"
                active={activeTab === 'pages-list'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('pages-list');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Globe className="w-4 h-4 text-slate-600 shrink-0" />}
                label="SEO & Meta Ayarları"
                active={activeTab === 'pages-seo'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('pages-seo');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Layers className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Menü Yapısı"
                active={activeTab === 'pages-menu'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('pages-menu');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />
            </>
          )}

          {/* AYARLAR SUB-PAGES */}
          {selectedModule === 'settings_module' && (
            <>
              <SidebarNavItem
                icon={<Settings className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Genel Sistem Ayarları"
                active={activeTab === 'settings-general'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('settings-general');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Shield className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Güvenlik & Oturum"
                active={activeTab === 'settings-security'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('settings-security');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />

              <SidebarNavItem
                icon={<Bell className="w-4 h-4 text-slate-600 shrink-0" />}
                label="Bildirim & E-Posta"
                active={activeTab === 'settings-notifications'}
                collapsed={!sidebarOpen}
                onClick={() => {
                  setActiveTab('settings-notifications');
                  if (typeof window !== 'undefined' && window.innerWidth < 768) setSidebarOpen(false);
                }}
              />
            </>
          )}
        </nav>

        {/* Bottom Menu: LogOut */}
        <div className="p-2.5 border-t border-slate-100">
          <div className="relative group">
            <button
              onClick={handleLogout}
              className={`w-full py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-600 flex items-center transition-all ${
                !sidebarOpen ? 'justify-center px-0' : 'px-3 gap-2.5'
              }`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {sidebarOpen && <span>Çıkış Yap</span>}
            </button>
            {!sidebarOpen && (
              <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-rose-900 text-white text-xs font-semibold rounded-xl shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none z-50 hidden md:flex items-center gap-1.5">
                <span>Çıkış Yap</span>
                <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-rose-900" />
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-slate-200/90 h-14 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-10 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
              title="Kenar Çubuğunu Gizle / Göster"
            >
              <PanelLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-slate-500 hidden sm:inline">|</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-700">Admin Paneli</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onBackToShowcase}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="Ana Sayfaya Dön"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Ana Vitrin</span>
            </button>
          </div>
        </header>

        {/* Main Body View Workspace */}
        <main className="p-4 sm:p-8 max-w-7xl w-full mx-auto space-y-6">
          {/* Active Tab View Component */}
          {activeTab === 'sponsors' && (
            <AdManagerConsole
              banners={banners}
              config={config}
              onUpdateConfig={onUpdateConfig}
              onOpenAddModal={onOpenAddModal}
              onOpenEditModal={onOpenEditModal}
              onDeleteBanner={onDeleteBanner}
              onToggleActive={onToggleActive}
              onUpdateBanner={onUpdateBanner}
              onResetData={onResetData}
            />
          )}

          {activeTab === 'analytics' && (
            <AdAnalyticsDashboard banners={banners} />
          )}

          {activeTab === 'social' && (
            <SocialLinksManager
              socialLinks={socialLinks}
              onAddSocialLink={onAddSocialLink}
              onUpdateSocialLink={onUpdateSocialLink}
              onDeleteSocialLink={onDeleteSocialLink}
              onToggleActive={onToggleSocialLinkActive}
              onResetSocials={onResetSocials}
            />
          )}

          {/* KULLANICILAR MODÜLÜ SAYFALARI */}
          {(activeTab === 'users-list' || (activeTab as string) === 'users') && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-slate-700" />
                    <span>Kullanıcı Listesi</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">Admin ve yetkili kullanıcı hesaplarını yönetin</p>
                </div>
                <button className="px-3.5 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 hover:bg-slate-800 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Yeni Kullanıcı Ekle</span>
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                <div className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-700 text-xs">
                      AD
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Sistem Yöneticisi (admin)</h4>
                      <p className="text-[11px] text-slate-500">Süper Admin • Aktif Oturum</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-[10px] font-bold">
                    Süper Admin
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users-roles' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-slate-700" />
                  <span>Roller ve Yetki Yönetimi</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Kullanıcı rollerini ve izin seviyelerini tanımlayın</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Süper Admin</span>
                    <span className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded text-[10px] font-bold">Tam Yetki</span>
                  </div>
                  <p className="text-xs text-slate-500">Tüm sistem ayarlarına ve sponsor reklam yönetimine tam erişim.</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Editör</span>
                    <span className="px-2 py-0.5 bg-slate-200 text-slate-700 rounded text-[10px] font-bold">Sınırlı</span>
                  </div>
                  <p className="text-xs text-slate-500">Sadece sponsor içeriklerini düzenleyebilir, sistem ayarlarına erişemez.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users-logs' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-slate-700" />
                  <span>Oturum & İşlem Günlükleri</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Yönetici girişleri ve sistem değişiklik kayıtları</p>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-semibold text-slate-800">Admin Girişi Başarılı</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">Bugün, 09:38</span>
                </div>
              </div>
            </div>
          )}

          {/* TEMA MODÜLÜ SAYFALARI */}
          {(activeTab === 'theme-general' || (activeTab as string) === 'theme') && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Palette className="w-5 h-5 text-sky-600" />
                    <span>Genel Görünüm Yönetimi & Masaüstü Mockup</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Uygulamadaki tüm bölümlerin görünürlüğünü canlı masaüstü teması mockup'ı üzerinden tıkla-yönet ile kontrol edin.
                  </p>
                </div>
              </div>

              {/* INTERACTIVE DESKTOP THEME MOCKUP & SECTION SWITCHES */}
              <ThemeDesktopMockup
                config={config}
                onUpdateConfig={onUpdateConfig}
              />
            </div>
          )}

          {activeTab === 'theme-banner-config' && (
            <div className="space-y-6">
              {/* TOP CARD: KULE & REKLAM ALANI YAPIŞKAN / TEMA AYARLARI */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
                <div className="pb-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-sky-600" />
                      <span>Kule & Reklam Ayarları</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Sağ Kule, Sol Kule, Slider ve Mobil Yapışkan alanlarının tema bazlı genişlik, otomatik geçiş ve aktiflik yapılandırmaları.
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenAddModal()}
                    className="px-3.5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors self-start sm:self-auto shadow-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Yeni Sponsor / Banner Ekle</span>
                  </button>
                </div>

                {/* 4 REKLAM BÖLGESİ YAPILANDIRMA KARTLARI */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* CARD 1: ÜST DENEME BONUSLARI SLIDER */}
                  <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Crown className="w-4 h-4 text-amber-600" />
                        <span className="text-xs font-bold text-slate-900">Üst Slider</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.topLeaderboardEnabled}
                          onChange={(e) => onUpdateConfig({ ...config, topLeaderboardEnabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Üst tepe alanında bulunan Deneme Bonusları slider çubuğu.
                    </p>
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-medium">Oto Geçiş Süresi:</span>
                      <select
                        value={config.rotationIntervalSec || 3}
                        onChange={(e) => onUpdateConfig({ ...config, rotationIntervalSec: Number(e.target.value) })}
                        className="px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-800 cursor-pointer focus:outline-none focus:ring-1 focus:ring-sky-600"
                      >
                        <option value={3}>3 Saniye (Hızlı)</option>
                        <option value={5}>5 Saniye (Varsayılan)</option>
                        <option value={7}>7 Saniye</option>
                        <option value={10}>10 Saniye</option>
                      </select>
                    </div>
                  </div>

                  {/* CARD 2: SAĞ SABİT KULE */}
                  <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-purple-600" />
                        <span className="text-xs font-bold text-slate-900">Sağ Kule (VIP)</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.rightEnabled}
                          onChange={(e) => onUpdateConfig({ ...config, rightEnabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Ekranın sağında sabit duran kule sponsor banner alanı.
                    </p>
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-medium">Kule Genişliği:</span>
                      <select
                        value={config.rightWidth || 220}
                        onChange={(e) => onUpdateConfig({ ...config, rightWidth: Number(e.target.value) })}
                        className="px-2 py-1 bg-white border border-slate-300 rounded-lg text-xs font-bold text-slate-800 cursor-pointer focus:outline-none focus:ring-1 focus:ring-sky-600"
                      >
                        <option value={180}>180px (Dar Kule)</option>
                        <option value={220}>220px (Standart)</option>
                        <option value={260}>260px (Geniş Kule)</option>
                      </select>
                    </div>
                  </div>

                  {/* CARD 3: SOL MENÜ / KULE */}
                  <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-sky-600" />
                        <span className="text-xs font-bold text-slate-900">Sol Menü Kulesi</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.leftEnabled}
                          onChange={(e) => onUpdateConfig({ ...config, leftEnabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Sol gezinti menüsünün altında yer alan özel sponsor alanı.
                    </p>
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-medium">Resmi Kanallar:</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.officialChannelsEnabled ?? true}
                          onChange={(e) => onUpdateConfig({ ...config, officialChannelsEnabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-7 h-4 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-sky-600"></div>
                      </label>
                    </div>
                  </div>

                  {/* CARD 4: MOBİL ALT YAPIŞKAN */}
                  <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-bold text-slate-900">Mobil Yapışkan Band</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.mobileBottomStickyEnabled}
                          onChange={(e) => onUpdateConfig({ ...config, mobileBottomStickyEnabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Mobil cihazlarda ekranın en altında sabit duran yapışkan reklam.
                    </p>
                    <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <span className="text-slate-600 font-medium">Konum Tipi:</span>
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded text-[10px] border border-emerald-200">
                        Sabit Alt Band
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECOND CARD: SPONSOR YERLEŞİM VE KONUM YÖNETİMİ PANELİ */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
                <div className="pb-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Settings className="w-5 h-5 text-sky-600" />
                      <span>Sponsor Yerleşim & Konum Yönetimi</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Sponsor ekleme modalında yer alan Yerleşim ve Konum seçimlerini doğrudan buradan hızlıca değiştirebilir ve düzenleyebilirsiniz.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-medium">Toplam Sponsor:</span>
                    <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 rounded-lg text-xs font-bold border border-slate-200">
                      {banners.length}
                    </span>
                  </div>
                </div>

                {/* SEARCH AND LOCATION FILTER TABS */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Sponsor adı veya marka ara..."
                      value={placementSearchTerm}
                      onChange={(e) => setPlacementSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-600"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                    {[
                      { id: 'all', label: 'Tümü' },
                      { id: 'top_leaderboard', label: 'Üst Slider' },
                      { id: 'right_skyscraper', label: 'Sağ Kule' },
                      { id: 'left_skyscraper', label: 'Sol Kule' },
                      { id: 'main_grid', label: 'Vitrin' },
                      { id: 'bottom_mobile_sticky', label: 'Mobil Sticky' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setPlacementFilter(tab.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                          placementFilter === tab.id
                            ? 'bg-slate-900 text-white shadow-2xs'
                            : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* SPONSOR LIST TABLE / GRID */}
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white">
                  {banners
                    .filter((b) => {
                      const matchesSearch =
                        b.title.toLowerCase().includes(placementSearchTerm.toLowerCase()) ||
                        b.advertiserName.toLowerCase().includes(placementSearchTerm.toLowerCase());
                      if (!matchesSearch) return false;

                      if (placementFilter === 'all') return true;
                      if (placementFilter === 'top_leaderboard') return b.position === 'top_leaderboard' || (b.position === 'auto' && b.tier === 'ana');
                      if (placementFilter === 'right_skyscraper') return b.position === 'right_skyscraper' || (b.position === 'auto' && b.tier === 'vip');
                      if (placementFilter === 'left_skyscraper') return b.position === 'left_skyscraper';
                      if (placementFilter === 'main_grid') return b.position === 'main_grid' || (b.position === 'auto' && b.tier === 'guvenilir');
                      if (placementFilter === 'bottom_mobile_sticky') return b.position === 'bottom_mobile_sticky';
                      return true;
                    })
                    .map((banner) => (
                      <div
                        key={banner.id}
                        className="p-4 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        {/* LEFT: BRAND INFO */}
                        <div className="flex items-center gap-3 min-w-[220px]">
                          {banner.imageUrl ? (
                            <img
                              src={banner.imageUrl}
                              alt={banner.title}
                              className="w-10 h-10 object-contain rounded-lg bg-slate-100 p-1 border border-slate-200 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs shrink-0">
                              {banner.title.substring(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-slate-900 truncate flex items-center gap-1.5">
                              <span>{banner.title}</span>
                              {banner.verified && (
                                <ShieldCheck className="w-3.5 h-3.5 text-sky-600 inline shrink-0" />
                              )}
                            </h4>
                            <p className="text-[11px] text-slate-500 truncate">{banner.advertiserName}</p>
                          </div>
                        </div>

                        {/* MIDDLE: TIER & POSITION SELECTION CONTROLS */}
                        <div className="flex flex-wrap items-center gap-3 flex-1">
                          {/* SEVİYE SELECT */}
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                              Sponsorluk Seviyesi
                            </label>
                            <select
                              value={banner.tier}
                              onChange={(e) =>
                                onUpdateBanner && onUpdateBanner(banner.id, { tier: e.target.value as any })
                              }
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold border focus:outline-none cursor-pointer ${
                                banner.tier === 'ana'
                                  ? 'bg-amber-50 text-amber-900 border-amber-300'
                                  : banner.tier === 'vip'
                                  ? 'bg-purple-50 text-purple-900 border-purple-300'
                                  : 'bg-sky-50 text-sky-900 border-sky-300'
                              }`}
                            >
                              <option value="ana">👑 Ana Sponsor</option>
                              <option value="vip">⭐ VIP Sponsor</option>
                              <option value="guvenilir">🛡️ Güvenilir Sponsor</option>
                            </select>
                          </div>

                          {/* KONUM SELECT */}
                          <div className="space-y-1 flex-1 min-w-[200px]">
                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                              Yerleşim Konumu (Kule / Slider)
                            </label>
                            <select
                              value={banner.position || 'auto'}
                              onChange={(e) =>
                                onUpdateBanner && onUpdateBanner(banner.id, { position: e.target.value as any })
                              }
                              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-sky-600 cursor-pointer"
                            >
                              <option value="auto">✨ Otomatik (Seviyeye Göre)</option>
                              <option value="top_leaderboard">Üst Tepe Banner (Slider)</option>
                              <option value="right_skyscraper">Sağ Sabit Banner (Kule)</option>
                              <option value="left_skyscraper">Sol Kule Banner</option>
                              <option value="main_grid">Vitrin Kartı</option>
                              <option value="bottom_mobile_sticky">Mobil Alt Yapışkan Band</option>
                            </select>
                          </div>
                        </div>

                        {/* RIGHT: TOGGLE & ACTIONS */}
                        <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                          <button
                            onClick={() => onToggleActive(banner.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition-colors ${
                              banner.active
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                                : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
                            }`}
                          >
                            {banner.active ? (
                              <>
                                <Eye className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Aktif</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                                <span>Pasif</span>
                              </>
                            )}
                          </button>

                          <button
                            onClick={() => onOpenEditModal(banner)}
                            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                            title="Sponsoru Detaylı Düzenle"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'theme-colors' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-sky-600" />
                    <span>Uygulama Renk Paleti Yönetimi</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Platformun tüm arayüz temalarını değiştirebilmeniz için tanımlanmış 4 adet özel renk paleti.
                  </p>
                </div>
                <div className="px-3 py-1 bg-sky-50 text-sky-700 border border-sky-200 rounded-xl text-xs font-bold flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-sky-600" />
                  <span>Geçerli Palet: {THEME_PALETTES.find(p => p.id === (config.themePaletteId || 'default'))?.name || 'Varsayılan'}</span>
                </div>
              </div>

              {/* INFO BANNER */}
              <div className="p-4 bg-sky-50/70 border border-sky-200/80 rounded-2xl flex items-start gap-3">
                <div className="p-2 bg-sky-500 text-white rounded-xl shrink-0">
                  <Palette className="w-5 h-5" />
                </div>
                <div className="text-xs text-sky-950 space-y-1">
                  <h4 className="font-bold">Canlı Tema Palet Değişimi</h4>
                  <p className="text-sky-800 leading-relaxed">
                    Aşağıdaki 4 renk paletinden birini seçtiğinizde tüm uygulama (Header, Yan Menüler, Sponsor Kartları, Footer ve Canlı Masaüstü Mockup) anında seçilen yeni renk paletine geçecektir.
                  </p>
                </div>
              </div>

              {/* 4 COLOR PALETTE CARDS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {THEME_PALETTES.map((palette) => {
                  const isSelected = (config.themePaletteId || 'default') === palette.id;

                  return (
                    <div
                      key={palette.id}
                      onClick={() => onUpdateConfig({ ...config, themePaletteId: palette.id })}
                      className={`p-5 rounded-2xl border-2 transition-all cursor-pointer relative space-y-4 ${
                        isSelected
                          ? 'bg-slate-900 text-white border-sky-500 shadow-xl ring-2 ring-sky-500/30'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 hover:shadow-md'
                      }`}
                    >
                      {/* CARD HEADER & BADGES */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className={`text-sm font-black ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                              {palette.name}
                            </h3>
                            {palette.isDefault && (
                              <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-600 border border-amber-500/30 font-bold text-[10px]">
                                VARSAYILAN
                              </span>
                            )}
                            {palette.id === 'navy_blue' && (
                              <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-400 border border-sky-500/40 font-bold text-[10px]">
                                #11234a GECE MAVİSİ
                              </span>
                            )}
                          </div>
                          <p className={`text-xs mt-0.5 ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                            Ana Arka Plan: <code className="font-mono text-[11px] font-bold">{palette.mainBg}</code>
                          </p>
                        </div>

                        {/* SELECT BADGE */}
                        {isSelected ? (
                          <div className="px-3 py-1 bg-emerald-500 text-slate-950 text-xs font-black rounded-xl flex items-center gap-1 shadow-xs">
                            <Check className="w-3.5 h-3.5" />
                            <span>AKTİF</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onUpdateConfig({ ...config, themePaletteId: palette.id });
                            }}
                            className="px-3 py-1 bg-slate-100 hover:bg-sky-600 hover:text-white text-slate-700 text-xs font-bold rounded-xl transition-all"
                          >
                            Seç
                          </button>
                        )}
                      </div>

                      {/* SWATCHES STRIP */}
                      <div className="space-y-1.5">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}>
                          Palet Renk Tonları
                        </span>
                        <div className="grid grid-cols-4 gap-2">
                          <div className="space-y-1">
                            <div 
                              className="h-8 rounded-lg border border-white/20 shadow-xs" 
                              style={{ backgroundColor: palette.mainBg }} 
                            />
                            <span className="text-[9px] font-mono block text-center opacity-80">Ana BG</span>
                          </div>
                          <div className="space-y-1">
                            <div 
                              className="h-8 rounded-lg border border-white/20 shadow-xs" 
                              style={{ backgroundColor: palette.cardBg }} 
                            />
                            <span className="text-[9px] font-mono block text-center opacity-80">Kart BG</span>
                          </div>
                          <div className="space-y-1">
                            <div 
                              className="h-8 rounded-lg border border-white/20 shadow-xs" 
                              style={{ backgroundColor: palette.secondaryBg }} 
                            />
                            <span className="text-[9px] font-mono block text-center opacity-80">Yüzey</span>
                          </div>
                          <div className="space-y-1">
                            <div 
                              className="h-8 rounded-lg border border-white/20 shadow-xs" 
                              style={{ backgroundColor: palette.accentColor }} 
                            />
                            <span className="text-[9px] font-mono block text-center opacity-80">Vurgu</span>
                          </div>
                        </div>
                      </div>

                      {/* MINI CARD LIVE PREVIEW BOX */}
                      <div 
                        style={{ backgroundColor: palette.mainBg, color: palette.textColor }}
                        className="p-3 rounded-xl border border-white/10 space-y-2 select-none shadow-inner"
                      >
                        <div 
                          style={{ backgroundColor: palette.cardBg, borderColor: palette.borderColor }}
                          className="p-2 rounded-lg border flex items-center justify-between text-[10px]"
                        >
                          <span className="font-bold truncate">Örnek Header Bar</span>
                          <span 
                            style={{ backgroundColor: palette.accentColor }} 
                            className="px-2 py-0.5 rounded text-white font-black text-[9px]"
                          >
                            Buton
                          </span>
                        </div>
                        <div 
                          style={{ backgroundColor: palette.secondaryBg }}
                          className="p-2 rounded-lg text-[10px] flex items-center justify-between"
                        >
                          <span className="font-medium">Sponsor Kart Yüzeyi</span>
                          <span style={{ color: palette.accentColor }} className="font-black">₺1000</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SAYFALAR MODÜLÜ SAYFALARI */}
          {(activeTab === 'pages-list' || activeTab === 'pages-menu' || (activeTab as string) === 'pages' || selectedModule === 'pages_module') && activeTab !== 'pages-seo' && (
            <SidebarPagesManager
              config={config}
              sidebarPages={sidebarPages}
              onUpdateConfig={onUpdateConfig}
              onAddSidebarPage={onAddSidebarPage}
              onUpdateSidebarPage={onUpdateSidebarPage}
              onDeleteSidebarPage={onDeleteSidebarPage}
              onToggleSidebarPageActive={onToggleSidebarPageActive}
            />
          )}

          {activeTab === 'pages-seo' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-slate-700" />
                  <span>SEO & Meta Ayarları</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Arama motoru optimizasyonu ve sosyal medya paylaşım meta başlıkları</p>
              </div>
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <span className="text-xs font-bold text-slate-800 block">Site Meta Başlığı</span>
                <p className="text-xs text-slate-500">Sponsor Reklam & Medya Vitrini - Reklam Yönetimi</p>
              </div>
            </div>
          )}

          {/* AYARLAR MODÜLÜ SAYFALARI */}
          {(activeTab === 'settings-general' || (activeTab as string) === 'settings') && (
            <div className="space-y-6">
              {/* UYGULAMA LOGOSU ÖZELLEŞTİRİCİ */}
              <AppLogoSettings config={config} onUpdateConfig={onUpdateConfig} />

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-slate-700" />
                    <span>Genel Sistem Ayarları</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">Sistem başlığı, dil, zaman dilimi ve genel konfigürasyonlar</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                    <span className="text-xs font-bold text-slate-800 block">Site Başlığı</span>
                    <input 
                      type="text" 
                      value={config.logoText || "Sponsor Reklam & Medya Vitrini"} 
                      onChange={(e) => onUpdateConfig({ ...config, logoText: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:border-sky-600"
                    />
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                    <span className="text-xs font-bold text-slate-800 block">Sistem Dili</span>
                    <select className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:border-sky-600">
                      <option value="tr">Türkçe (TR)</option>
                      <option value="en">English (EN)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings-security' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-slate-700" />
                  <span>Güvenlik & Oturum Ayarları</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Admin şifre politikası ve iki faktörlü doğrulama tercihleri</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">İki Faktörlü Doğrulama (2FA)</h4>
                    <p className="text-xs text-slate-500">Yönetici girişlerinde ek doğrulama adımı gerektir</p>
                  </div>
                  <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-lg text-[10px] font-bold">Devre Dışı</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings-notifications' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-slate-700" />
                  <span>Bildirim & E-Posta Ayarları</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Sistem ve reklam süresi dolum e-posta uyarıları</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Sponsor Süresi Dolum Bildirimi</h4>
                    <p className="text-xs text-slate-500">Sponsor süresi bitmeden 3 gün önce yöneticiye e-posta gönder</p>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-[10px] font-bold">Aktif</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};



