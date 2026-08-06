import React, { useState } from 'react';
import { SidebarPage, SlotConfig } from '../types';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Share2, 
  Layers, 
  Link as LinkIcon, 
  Tag, 
  Eye, 
  EyeOff, 
  Home, 
  Star, 
  Crown, 
  Gift, 
  HelpCircle, 
  MessageSquare, 
  FileText, 
  Compass, 
  ExternalLink,
  Smartphone
} from 'lucide-react';

interface SidebarPagesManagerProps {
  config: SlotConfig;
  sidebarPages: SidebarPage[];
  onUpdateConfig: (newConfig: SlotConfig) => void;
  onAddSidebarPage: (page: Omit<SidebarPage, 'id'>) => void;
  onUpdateSidebarPage: (id: string, updated: Partial<SidebarPage>) => void;
  onDeleteSidebarPage: (id: string) => void;
  onToggleSidebarPageActive: (id: string) => void;
}

export const SidebarPagesManager: React.FC<SidebarPagesManagerProps> = ({
  config,
  sidebarPages,
  onUpdateConfig,
  onAddSidebarPage,
  onUpdateSidebarPage,
  onDeleteSidebarPage,
  onToggleSidebarPageActive,
}) => {
  const [newCategory, setNewCategory] = useState('HIZLI ERİŞİM');
  const [newCustomCategory, setNewCustomCategory] = useState('');
  const [useCustomCategory, setUseCustomCategory] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newIcon, setNewIcon] = useState('compass');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCategory, setEditCategory] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editIcon, setEditIcon] = useState('');

  const [pageToDelete, setPageToDelete] = useState<SidebarPage | null>(null);

  const existingCategories = Array.from(
    new Set([...sidebarPages.map(p => p.category), 'HIZLI ERİŞİM', 'BİLGİ & DESTEK', 'DİĞER SAYFALAR'])
  );

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCategory = useCustomCategory ? newCustomCategory.trim().toUpperCase() : newCategory.trim().toUpperCase();
    if (!finalCategory || !newTitle.trim()) {
      alert('Lütfen kategori ve sayfa adını doldurunuz.');
      return;
    }

    onAddSidebarPage({
      category: finalCategory,
      title: newTitle.trim(),
      url: newUrl.trim() || '#',
      iconName: newIcon,
      active: true,
    });

    setNewTitle('');
    setNewUrl('');
    if (useCustomCategory) {
      setNewCustomCategory('');
      setUseCustomCategory(false);
    }
  };

  const startEdit = (page: SidebarPage) => {
    setEditingId(page.id);
    setEditCategory(page.category);
    setEditTitle(page.title);
    setEditUrl(page.url);
    setEditIcon(page.iconName || 'compass');
  };

  const saveEdit = (id: string) => {
    if (!editCategory.trim() || !editTitle.trim()) {
      alert('Kategori ve sayfa adı boş bırakılamaz.');
      return;
    }
    onUpdateSidebarPage(id, {
      category: editCategory.trim().toUpperCase(),
      title: editTitle.trim(),
      url: editUrl.trim() || '#',
      iconName: editIcon,
    });
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const categoriesToRender = Array.from(new Set(sidebarPages.map(p => p.category)));

  return (
    <div className="space-y-6">
      {/* 1. OFFICIAL CHANNELS SHOW/HIDE TOGGLE CARD */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center shrink-0 shadow-2xs">
            <Share2 className="w-5.5 h-5.5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>"Resmi Kanallarımız" Bölümü Gösterim Durumu</span>
              {config.officialChannelsEnabled !== false ? (
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-[10px] font-extrabold">Aktif (Gösteriliyor)</span>
              ) : (
                <span className="px-2 py-0.5 bg-slate-100 text-slate-500 border border-slate-200 rounded-md text-[10px] font-bold">Gizli (Devre Dışı)</span>
              )}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sol menünün alt kısmında yer alan sosyal medya hesapları ("Resmi Kanallarımız") bloğunu bu anahtarla anında gizleyip gösterebilirsiniz.
            </p>
          </div>
        </div>

        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={config.officialChannelsEnabled !== false}
            onChange={(e) => onUpdateConfig({ ...config, officialChannelsEnabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-600"></div>
          <span className="ml-3 text-xs font-bold text-slate-700">
            {config.officialChannelsEnabled !== false ? 'Görünür' : 'Gizli'}
          </span>
        </label>
      </div>

      {/* 2. MOBİL UYGULAMA ALANI AYARLARI */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center shrink-0 shadow-2xs">
              <Smartphone className="w-5.5 h-5.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>Sol Menü Mobil Uygulama Ayarları</span>
                {config.mobileAppEnabled !== false ? (
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-[10px] font-extrabold">Aktif (Gösteriliyor)</span>
                ) : (
                  <span className="px-2 py-0.5 bg-slate-100 text-slate-500 border border-slate-200 rounded-md text-[10px] font-bold">Gizli (Devre Dışı)</span>
                )}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Sol menünün alt tarafında yer alan mobil uygulama promosyon kartını düzenleyin. Boş bırakılan alanlar sitede görünmez.
              </p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer shrink-0">
            <input
              type="checkbox"
              checked={config.mobileAppEnabled !== false}
              onChange={(e) => onUpdateConfig({ ...config, mobileAppEnabled: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-600"></div>
            <span className="ml-3 text-xs font-bold text-slate-700">
              {config.mobileAppEnabled !== false ? 'Görünür' : 'Gizli'}
            </span>
          </label>
        </div>

        {config.mobileAppEnabled !== false && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-1">
            {/* 1. BAŞLIK */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Başlık
              </label>
              <input
                type="text"
                value={config.mobileAppTitle ?? ''}
                onChange={(e) => onUpdateConfig({ ...config, mobileAppTitle: e.target.value })}
                placeholder="Mobil Uygulama"
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
              />
              <p className="text-[10px] text-slate-400">Boş ise başlık gizlenir.</p>
            </div>

            {/* 2. ROZET ETİKETİ */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Rozet Etiketi
              </label>
              <input
                type="text"
                value={config.mobileAppBadgeText ?? ''}
                onChange={(e) => onUpdateConfig({ ...config, mobileAppBadgeText: e.target.value })}
                placeholder="YAYINDA!"
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
              />
              <p className="text-[10px] text-slate-400">Boş ise rozet gizlenir.</p>
            </div>

            {/* 3. BAĞLANTI LİNKİ */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Bağlantı Linki
              </label>
              <input
                type="text"
                value={config.mobileAppUrl ?? ''}
                onChange={(e) => onUpdateConfig({ ...config, mobileAppUrl: e.target.value })}
                placeholder="https://..."
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
              />
              <p className="text-[10px] text-slate-400">Yönlendirilecek indirme adresi.</p>
            </div>

            {/* 4. BUTON METNİ */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Buton Metni
              </label>
              <input
                type="text"
                value={config.mobileAppButtonText ?? ''}
                onChange={(e) => onUpdateConfig({ ...config, mobileAppButtonText: e.target.value })}
                placeholder="Uygulamayı İndir"
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
              />
              <p className="text-[10px] text-slate-400">Tıklama buton metni.</p>
            </div>
          </div>
        )}
      </div>

      {/* 3. NEW SIDEBAR PAGE ADD FORM */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
        <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-sky-600" />
              <span>Yeni Sol Menü Sayfası Ekle</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sol menüye kategori başlığı, sayfa adı ve yönlendirme bağlantısı ekleyin
            </p>
          </div>
        </div>

        <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Menü Kategorisi */}
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              <span>Menü Kategorisi</span>
            </label>
            {!useCustomCategory ? (
              <div className="flex gap-2">
                <select
                  value={newCategory}
                  onChange={(e) => {
                    if (e.target.value === '__NEW__') {
                      setUseCustomCategory(true);
                    } else {
                      setNewCategory(e.target.value);
                    }
                  }}
                  className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                >
                  {existingCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  <option value="__NEW__">+ Yeni Kategori Oluştur...</option>
                </select>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCustomCategory}
                  onChange={(e) => setNewCustomCategory(e.target.value)}
                  placeholder="Örn: MÜŞTERİ HİZMETLERİ"
                  className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-sky-300 bg-sky-50/50 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 uppercase"
                />
                <button
                  type="button"
                  onClick={() => setUseCustomCategory(false)}
                  className="px-2.5 py-2 text-xs font-bold bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200"
                >
                  İptal
                </button>
              </div>
            )}
          </div>

          {/* Sayfa Adı */}
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
              <span>Sayfa Adı</span>
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Örn: Canlı Destek & Şikayet"
              required
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
          </div>

          {/* Sayfa Bağlantısı (URL) */}
          <div className="md:col-span-4 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <LinkIcon className="w-3.5 h-3.5 text-slate-400" />
              <span>Sayfa Bağlantısı (URL)</span>
            </label>
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="Örn: /#anasayfa veya https://t.me/..."
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
            />
          </div>

          {/* İkon Seçimi & Ekle Butonu */}
          <div className="md:col-span-12 flex flex-col md:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto py-1">
              <span className="text-xs font-bold text-slate-500 shrink-0">İkon:</span>
              {[
                { name: 'home', label: 'Anasayfa', icon: <Home className="w-3.5 h-3.5 text-sky-500" /> },
                { name: 'star', label: 'Yıldız', icon: <Star className="w-3.5 h-3.5 text-amber-500" /> },
                { name: 'crown', label: 'VIP Crown', icon: <Crown className="w-3.5 h-3.5 text-amber-500" /> },
                { name: 'gift', label: 'Bonus Gift', icon: <Gift className="w-3.5 h-3.5 text-rose-500" /> },
                { name: 'helpcircle', label: 'Anket/Soru', icon: <HelpCircle className="w-3.5 h-3.5 text-purple-500" /> },
                { name: 'messagesquare', label: 'Mesaj/Şikayet', icon: <MessageSquare className="w-3.5 h-3.5 text-emerald-500" /> },
                { name: 'filetext', label: 'Form/Belge', icon: <FileText className="w-3.5 h-3.5 text-blue-500" /> },
                { name: 'compass', label: 'Pusula', icon: <Compass className="w-3.5 h-3.5 text-slate-500" /> },
              ].map(ic => (
                <button
                  key={ic.name}
                  type="button"
                  onClick={() => setNewIcon(ic.name)}
                  className={`p-2 rounded-lg border text-xs flex items-center gap-1.5 transition-all shrink-0 ${
                    newIcon === ic.name
                      ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-500/20 font-bold'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  {ic.icon}
                  <span>{ic.label}</span>
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Sayfayı Menüye Ekle</span>
            </button>
          </div>
        </form>
      </div>

      {/* 3. CURRENT SIDEBAR PAGES LIST BY CATEGORY */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-slate-700" />
              <span>Mevcut Sol Menü Sayfaları ({sidebarPages.length})</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sol menüde yayınlanan sayfaları kontrol edin, düzenleyin veya kaldırın
            </p>
          </div>
        </div>

        {categoriesToRender.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
            <p className="text-xs text-slate-500 font-medium">Henüz sol menü sayfası eklenmedi.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {categoriesToRender.map((category) => {
              const pagesInCat = sidebarPages.filter(p => p.category === category);
              return (
                <div key={category} className="space-y-3">
                  <div className="flex items-center gap-2 px-1">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                      {category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">({pagesInCat.length} sayfa)</span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    {pagesInCat.map((page) => {
                      const isEditing = editingId === page.id;

                      if (isEditing) {
                        return (
                          <div key={page.id} className="p-4 bg-sky-50/70 border border-sky-300 rounded-xl space-y-3 shadow-2xs">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                              <div>
                                <label className="text-[10px] font-bold text-slate-600 block mb-1">Kategori</label>
                                <input
                                  type="text"
                                  value={editCategory}
                                  onChange={(e) => setEditCategory(e.target.value)}
                                  className="w-full text-xs font-semibold px-2.5 py-2 rounded-lg border border-slate-300 bg-white"
                                />
                              </div>
                              <div>
                                <label className="text-[10px] font-bold text-slate-600 block mb-1">Sayfa Adı</label>
                                <input
                                  type="text"
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  className="w-full text-xs font-semibold px-2.5 py-2 rounded-lg border border-slate-300 bg-white"
                                />
                              </div>
                              <div>
                                <label className="text-[10px] font-bold text-slate-600 block mb-1">Bağlantı (URL)</label>
                                <input
                                  type="text"
                                  value={editUrl}
                                  onChange={(e) => setEditUrl(e.target.value)}
                                  className="w-full text-xs font-semibold px-2.5 py-2 rounded-lg border border-slate-300 bg-white"
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-sky-200/60">
                              <button
                                type="button"
                                onClick={cancelEdit}
                                className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-200/70 rounded-lg"
                              >
                                İptal
                              </button>
                              <button
                                type="button"
                                onClick={() => saveEdit(page.id)}
                                className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-2xs"
                              >
                                <Check className="w-3.5 h-3.5" />
                                Kaydet
                              </button>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={page.id}
                          className={`p-3.5 border rounded-xl flex items-center justify-between gap-3 transition-all ${
                            page.active
                              ? 'bg-slate-50/90 border-slate-200 hover:border-slate-300'
                              : 'bg-slate-100/50 border-slate-200 opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs">
                              {page.iconName === 'home' && <Home className="w-4 h-4 text-sky-600" />}
                              {page.iconName === 'star' && <Star className="w-4 h-4 text-amber-500" />}
                              {page.iconName === 'crown' && <Crown className="w-4 h-4 text-amber-500" />}
                              {page.iconName === 'gift' && <Gift className="w-4 h-4 text-rose-500" />}
                              {page.iconName === 'helpcircle' && <HelpCircle className="w-4 h-4 text-purple-500" />}
                              {page.iconName === 'messagesquare' && <MessageSquare className="w-4 h-4 text-emerald-500" />}
                              {page.iconName === 'filetext' && <FileText className="w-4 h-4 text-blue-500" />}
                              {(!page.iconName || page.iconName === 'compass') && <Compass className="w-4 h-4 text-slate-500" />}
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <h4 className="text-xs font-bold text-slate-900 truncate">{page.title}</h4>
                                {page.active ? (
                                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[9px] font-bold">Aktif</span>
                                ) : (
                                  <span className="px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-[9px] font-bold">Pasif</span>
                                )}
                              </div>
                              <p className="text-[11px] text-slate-500 truncate font-mono mt-0.5 flex items-center gap-1">
                                <span>{page.url}</span>
                                {page.url.startsWith('http') && <ExternalLink className="w-3 h-3 text-slate-400" />}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onToggleSidebarPageActive(page.id)}
                              title={page.active ? 'Pasife Al' : 'Aktife Al'}
                              className={`p-1.5 rounded-lg border text-xs font-bold transition-all ${
                                page.active
                                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                  : 'bg-slate-200 border-slate-300 text-slate-600 hover:bg-slate-300'
                              }`}
                            >
                              {page.active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                            </button>

                            <button
                              type="button"
                              onClick={() => startEdit(page)}
                              title="Düzenle"
                              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 transition-all"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setPageToDelete(page)}
                              title="Sil"
                              className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {pageToDelete && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Sol Menü Sayfasını Sil</h3>
                <p className="text-xs text-slate-500">Bu işlem geri alınamaz</p>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
              <strong className="text-slate-900">"{pageToDelete.title}"</strong> ({pageToDelete.category}) adlı sol menü sayfasını kaldırmak istediğinize emin misiniz?
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setPageToDelete(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
              >
                İptal
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteSidebarPage(pageToDelete.id);
                  setPageToDelete(null);
                }}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all"
              >
                Evet, Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
