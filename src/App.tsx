import React, { useState, useEffect, useCallback } from 'react';
import { Banner, SlotConfig, ViewMode, SponsorTier, BannerPosition, SocialLink, SidebarPage } from './types';
import { INITIAL_BANNERS, INITIAL_SLOT_CONFIG, INITIAL_SOCIAL_LINKS, INITIAL_SIDEBAR_PAGES } from './data/initialData';
import { SponsorShowcaseView } from './components/SponsorShowcaseView';
import { AdminPageView } from './components/AdminPageView';
import { BannerEditorModal } from './components/BannerEditorModal';
import { MobileStickyBanner } from './components/MobileStickyBanner';
import { supabase } from './lib/supabaseClient';
import {
  fetchAllData,
  insertBanner,
  updateBannerRow,
  deleteBannerRow,
  incrementBannerStat,
  saveSlotConfig,
  insertSocialLink,
  updateSocialLinkRow,
  deleteSocialLinkRow,
  insertSidebarPageRow,
  updateSidebarPageRow,
  deleteSidebarPageRow,
} from './lib/db';

export function App() {
  // Veri artık Supabase'den geliyor; ilk açılışta yükleniyor.
  const [banners, setBanners] = useState<Banner[]>([]);
  const [slotConfig, setSlotConfig] = useState<SlotConfig>(INITIAL_SLOT_CONFIG);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [sidebarPages, setSidebarPages] = useState<SidebarPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await fetchAllData();
      setBanners(data.banners);
      if (data.slotConfig) setSlotConfig(data.slotConfig);
      setSocialLinks(data.socialLinks);
      setSidebarPages(data.sidebarPages);
    } catch (err: any) {
      console.error('Supabase veri yükleme hatası:', err);
      setLoadError(err?.message ?? 'Veriler yüklenemedi. Supabase bağlantısını kontrol edin.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Current Page View: 'showcase' (Public Site) vs 'admin' (Separate Admin Page)
  const [currentView, setCurrentView] = useState<ViewMode>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.hash === '#admin' || window.location.search.includes('admin=true')) {
        return 'admin';
      }
    }
    return 'showcase';
  });

  useEffect(() => {
    // Automatically clean up unwanted hash tags like #sikayet from the URL bar
    if (typeof window !== 'undefined' && window.location.hash && window.location.hash !== '#admin') {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch {
        // Fallback
      }
    }

    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setCurrentView('admin');
      } else {
        setCurrentView('showcase');
        if (window.location.hash && window.location.hash !== '#admin') {
          try {
            history.replaceState(null, '', window.location.pathname + window.location.search);
          } catch {
            // Fallback
          }
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Modal State for adding/editing banners
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [modalTier, setModalTier] = useState<SponsorTier>('ana');
  const [modalPosition, setModalPosition] = useState<BannerPosition>('top_leaderboard');

  // Social Links CRUD Handlers (optimistic UI + Supabase persist)
  const handleAddSocialLink = (newLinkData: Omit<SocialLink, 'id'>) => {
    insertSocialLink(newLinkData)
      .then(newLink => setSocialLinks(prev => [newLink, ...prev]))
      .catch(err => console.error('Sosyal link eklenemedi:', err));
  };

  const handleUpdateSocialLink = (id: string, updated: Partial<SocialLink>) => {
    setSocialLinks(prev => prev.map(link => (link.id === id ? { ...link, ...updated } : link)));
    updateSocialLinkRow(id, updated).catch(err => console.error('Sosyal link güncellenemedi:', err));
  };

  const handleDeleteSocialLink = (id: string) => {
    setSocialLinks(prev => prev.filter(link => link.id !== id));
    deleteSocialLinkRow(id).catch(err => console.error('Sosyal link silinemedi:', err));
  };

  const handleToggleSocialLinkActive = (id: string) => {
    const current = socialLinks.find(l => l.id === id);
    if (!current) return;
    handleUpdateSocialLink(id, { active: !current.active });
  };

  // Sidebar Pages CRUD Handlers
  const handleAddSidebarPage = (newPageData: Omit<SidebarPage, 'id'>) => {
    insertSidebarPageRow(newPageData)
      .then(newPage => setSidebarPages(prev => [...prev, newPage]))
      .catch(err => console.error('Sayfa eklenemedi:', err));
  };

  const handleUpdateSidebarPage = (id: string, updated: Partial<SidebarPage>) => {
    setSidebarPages(prev => prev.map(page => (page.id === id ? { ...page, ...updated } : page)));
    updateSidebarPageRow(id, updated).catch(err => console.error('Sayfa güncellenemedi:', err));
  };

  const handleDeleteSidebarPage = (id: string) => {
    setSidebarPages(prev => prev.filter(page => page.id !== id));
    deleteSidebarPageRow(id).catch(err => console.error('Sayfa silinemedi:', err));
  };

  const handleToggleSidebarPageActive = (id: string) => {
    const current = sidebarPages.find(p => p.id === id);
    if (!current) return;
    handleUpdateSidebarPage(id, { active: !current.active });
  };

  // Record Click (tıklama sayısı Supabase'de RPC ile herkes için ortak artırılır)
  const handleBannerClick = (bannerId: string, url: string) => {
    setBanners(prev =>
      prev.map(b => (b.id === bannerId ? { ...b, clicks: b.clicks + 1 } : b))
    );
    incrementBannerStat(bannerId, 'click');

    if (url && url !== '#' && !url.startsWith('javascript:')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  // Record Impression: aktif banner'lar ilk yüklendiğinde bir kez sayılır (tüm ziyaretçiler için ortak)
  const impressionsCountedRef = React.useRef(false);
  useEffect(() => {
    if (isLoading || impressionsCountedRef.current || banners.length === 0) return;
    impressionsCountedRef.current = true;
    banners.filter(b => b.active).forEach(b => {
      incrementBannerStat(b.id, 'impression');
    });
    setBanners(prev => prev.map(b => (b.active ? { ...b, impressions: b.impressions + 1 } : b)));
  }, [isLoading, banners.length]);

  // Toggle active status
  const handleToggleBannerActive = (bannerId: string) => {
    const current = banners.find(b => b.id === bannerId);
    if (!current) return;
    setBanners(prev => prev.map(b => (b.id === bannerId ? { ...b, active: !b.active } : b)));
    updateBannerRow(bannerId, { active: !current.active }).catch(err => console.error('Banner güncellenemedi:', err));
  };

  // Delete banner
  const handleDeleteBanner = (bannerId: string) => {
    setBanners(prev => prev.filter(b => b.id !== bannerId));
    deleteBannerRow(bannerId).catch(err => console.error('Banner silinemedi:', err));
  };

  // Reset to initial screenshot sample data (Supabase üzerinde: sil + yeniden ekle)
  const handleResetData = async () => {
    try {
      await Promise.all([
        supabase.from('banners').delete().neq('id', '__none__'),
        supabase.from('social_links').delete().neq('id', '__none__'),
        supabase.from('sidebar_pages').delete().neq('id', '__none__'),
      ]);
      await saveSlotConfig(INITIAL_SLOT_CONFIG);
      for (const b of INITIAL_BANNERS) {
        const { id, createdAt, impressions, clicks, ...rest } = b;
        await insertBanner(rest);
      }
      for (const s of INITIAL_SOCIAL_LINKS) {
        const { id, ...rest } = s;
        await insertSocialLink(rest);
      }
      for (const p of INITIAL_SIDEBAR_PAGES) {
        const { id, ...rest } = p;
        await insertSidebarPageRow(rest);
      }
      await loadData();
    } catch (err) {
      console.error('Veriler sıfırlanamadı:', err);
    }
  };

  // Save Banner (Add or Edit)
  const handleSaveBanner = (bannerData: Omit<Banner, 'id' | 'createdAt' | 'impressions' | 'clicks'>) => {
    if (editingBanner) {
      setBanners(prev => prev.map(b => (b.id === editingBanner.id ? { ...b, ...bannerData } : b)));
      updateBannerRow(editingBanner.id, bannerData).catch(err => console.error('Banner güncellenemedi:', err));
    } else {
      insertBanner(bannerData)
        .then(newBanner => setBanners(prev => [newBanner, ...prev]))
        .catch(err => console.error('Banner eklenemedi:', err));
    }
    setEditingBanner(null);
    setIsModalOpen(false);
  };

  // Open Modal to Add
  const handleOpenAddModal = (tierOrPos?: SponsorTier | BannerPosition) => {
    setEditingBanner(null);
    if (tierOrPos === 'left_skyscraper' || tierOrPos === 'right_skyscraper' || tierOrPos === 'top_leaderboard' || tierOrPos === 'main_grid' || tierOrPos === 'bottom_mobile_sticky') {
      setModalPosition(tierOrPos as BannerPosition);
      setModalTier('vip');
    } else if (tierOrPos === 'ana' || tierOrPos === 'vip' || tierOrPos === 'guvenilir') {
      setModalTier(tierOrPos as SponsorTier);
      setModalPosition('auto');
    } else {
      setModalTier('ana');
      setModalPosition('auto');
    }
    setIsModalOpen(true);
  };

  // Open Modal to Edit
  const handleOpenEditModal = (banner: Banner) => {
    setEditingBanner(banner);
    setModalTier(banner.tier);
    setModalPosition(banner.position);
    setIsModalOpen(true);
  };

  // Update specific banner fields
  const handleUpdateBanner = (bannerId: string, updatedFields: Partial<Banner>) => {
    setBanners(prev => prev.map(b => (b.id === bannerId ? { ...b, ...updatedFields } : b)));
    updateBannerRow(bannerId, updatedFields).catch(err => console.error('Banner güncellenemedi:', err));
  };

  // Slot config güncellemesi (tema/yerleşim ayarları)
  const handleUpdateConfig = (newConfig: SlotConfig) => {
    setSlotConfig(newConfig);
    saveSlotConfig(newConfig).catch(err => console.error('Ayarlar kaydedilemedi:', err));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#111723] text-slate-300 flex items-center justify-center text-sm font-medium">
        Yükleniyor…
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-[#111723] text-slate-200 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-rose-400 font-semibold">Veriler yüklenemedi</p>
        <p className="text-xs text-slate-400 max-w-md">{loadError}</p>
        <p className="text-xs text-slate-500 max-w-md">
          VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY ortam değişkenlerinin tanımlı olduğundan emin olun.
        </p>
        <button
          onClick={loadData}
          className="px-4 py-2 bg-sky-600 hover:bg-sky-700 rounded-lg text-xs font-bold"
        >
          Tekrar Dene
        </button>
      </div>
    );
  }

  // RENDER DEDICATED SEPARATE ADMIN PAGE
  if (currentView === 'admin' || currentView === 'analytics') {
    return (
      <>
        <AdminPageView
          banners={banners}
          config={slotConfig}
          socialLinks={socialLinks}
          sidebarPages={sidebarPages}
          onUpdateConfig={handleUpdateConfig}
          onOpenAddModal={handleOpenAddModal}
          onOpenEditModal={handleOpenEditModal}
          onDeleteBanner={handleDeleteBanner}
          onToggleActive={handleToggleBannerActive}
          onUpdateBanner={handleUpdateBanner}
          onResetData={handleResetData}
          onBackToShowcase={() => setCurrentView('showcase')}
          onAddSocialLink={handleAddSocialLink}
          onUpdateSocialLink={handleUpdateSocialLink}
          onDeleteSocialLink={handleDeleteSocialLink}
          onToggleSocialLinkActive={handleToggleSocialLinkActive}
          onAddSidebarPage={handleAddSidebarPage}
          onUpdateSidebarPage={handleUpdateSidebarPage}
          onDeleteSidebarPage={handleDeleteSidebarPage}
          onToggleSidebarPageActive={handleToggleSidebarPageActive}
        />

        <BannerEditorModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingBanner(null);
          }}
          onSave={handleSaveBanner}
          editingBanner={editingBanner}
          initialTier={modalTier}
          initialPosition={modalPosition}
        />
      </>
    );
  }

  // RENDER PUBLIC SHOWCASE SITE WITH RIGHT FIXED BANNER & LEFT NAVIGATION
  return (
    <div className="min-h-screen bg-[#111723] text-slate-100 font-sans flex flex-col">
      <SponsorShowcaseView
        banners={banners}
        config={slotConfig}
        socialLinks={socialLinks}
        sidebarPages={sidebarPages}
        onBannerClick={handleBannerClick}
        onOpenAddModal={handleOpenAddModal}
        onNavigateToAdmin={() => setCurrentView('admin')}
      />

      {/* Mobile Sticky Banner */}
      <MobileStickyBanner
        banners={banners}
        config={slotConfig}
        onBannerClick={handleBannerClick}
      />

      {/* Add / Edit Modal */}
      <BannerEditorModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBanner(null);
        }}
        onSave={handleSaveBanner}
        editingBanner={editingBanner}
        initialTier={modalTier}
        initialPosition={modalPosition}
      />
    </div>
  );
}

export default App;
