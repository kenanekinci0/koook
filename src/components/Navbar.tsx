import React from 'react';
import { ViewMode, DevicePreview } from '../types';
import { LayoutGrid, Settings, BarChart2, Monitor, Tablet, Smartphone, PlusCircle, Crown } from 'lucide-react';

interface NavbarProps {
  currentView: ViewMode;
  setCurrentView: (view: ViewMode) => void;
  devicePreview: DevicePreview;
  setDevicePreview: (device: DevicePreview) => void;
  onOpenAddModal: () => void;
  activeBannerCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  devicePreview,
  setDevicePreview,
  onOpenAddModal,
  activeBannerCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 text-white backdrop-blur-md border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div 
          onClick={() => setCurrentView('showcase')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-black text-base sm:text-lg tracking-tight bg-gradient-to-r from-amber-300 via-white to-slate-200 bg-clip-text text-transparent">
                Sponsor Reklam Ajansı
              </h1>
              <span className="hidden sm:inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              Ana Sponsor, VIP ve Güvenilir Reklam Yayınlama Sitesi
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <nav className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-2xl border border-slate-700/60">
          <button
            onClick={() => setCurrentView('showcase')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all ${
              currentView === 'showcase'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Sponsor Vitrini</span>
          </button>

          <button
            onClick={() => setCurrentView('admin')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all ${
              currentView === 'admin'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Banner Yönetimi</span>
            <span className="sm:hidden">Yönetim</span>
            <span className="px-1.5 py-0.2 text-[10px] bg-slate-700 rounded-full text-slate-200">
              {activeBannerCount}
            </span>
          </button>

          <button
            onClick={() => setCurrentView('analytics')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl flex items-center gap-2 transition-all ${
              currentView === 'analytics'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">İstatistikler</span>
          </button>
        </nav>

        {/* Device Viewport Toggle & Add CTA */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Responsive Preview Simulators */}
          <div className="hidden md:flex items-center bg-slate-800 p-1 rounded-xl border border-slate-700/60">
            <button
              onClick={() => setDevicePreview('desktop')}
              className={`p-1.5 rounded-lg transition-colors ${
                devicePreview === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
              title="Masaüstü Görünümü"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setDevicePreview('tablet')}
              className={`p-1.5 rounded-lg transition-colors ${
                devicePreview === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
              title="Tablet Görünümü"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setDevicePreview('mobile')}
              className={`p-1.5 rounded-lg transition-colors ${
                devicePreview === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
              title="Mobil Görünüm"
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Add Banner Modal Button */}
          <button
            onClick={onOpenAddModal}
            className="px-3.5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs rounded-xl shadow-lg transition-transform active:scale-95 flex items-center gap-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Sponsor Ekle</span>
          </button>
        </div>
      </div>
    </header>
  );
};
