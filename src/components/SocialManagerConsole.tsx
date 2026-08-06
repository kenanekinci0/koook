import React, { useState } from 'react';
import { SocialLink, SocialPlatform } from '../types';
import { 
  Share2, 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff, 
  Pencil, 
  ExternalLink, 
  Search, 
  Send, 
  Youtube, 
  Instagram, 
  Twitter, 
  MessageSquare, 
  Phone, 
  Globe, 
  X, 
  RotateCcw,
  Check,
  Sparkles,
  Users
} from 'lucide-react';

interface SocialManagerConsoleProps {
  socialLinks: SocialLink[];
  onAddSocial: (link: Omit<SocialLink, 'id'>) => void;
  onUpdateSocial: (id: string, updated: Partial<SocialLink>) => void;
  onDeleteSocial: (id: string) => void;
  onToggleActive: (id: string) => void;
  onResetSocials: () => void;
}

export const SocialManagerConsole: React.FC<SocialManagerConsoleProps> = ({
  socialLinks,
  onAddSocial,
  onUpdateSocial,
  onDeleteSocial,
  onToggleActive,
  onResetSocials,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSocial, setEditingSocial] = useState<SocialLink | null>(null);
  const [socialToDelete, setSocialToDelete] = useState<SocialLink | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Form State
  const [formData, setFormData] = useState<{
    platform: SocialPlatform;
    title: string;
    url: string;
    badgeText: string;
    followerCount: string;
    description: string;
    color: string;
    active: boolean;
  }>({
    platform: 'telegram',
    title: '',
    url: '',
    badgeText: '',
    followerCount: '',
    description: '',
    color: '#0284c7',
    active: true,
  });

  const platformPresets: { platform: SocialPlatform; label: string; defaultColor: string }[] = [
    { platform: 'telegram', label: 'Telegram', defaultColor: '#0284c7' },
    { platform: 'youtube', label: 'YouTube', defaultColor: '#dc2626' },
    { platform: 'instagram', label: 'Instagram', defaultColor: '#e1306c' },
    { platform: 'twitter', label: 'Twitter / X', defaultColor: '#0f1419' },
    { platform: 'whatsapp', label: 'WhatsApp', defaultColor: '#16a34a' },
    { platform: 'discord', label: 'Discord', defaultColor: '#5865f2' },
    { platform: 'other', label: 'Diğer / Web', defaultColor: '#d97706' },
  ];

  const getPlatformIcon = (platform: SocialPlatform, className = "w-5 h-5") => {
    switch (platform) {
      case 'telegram':
        return <Send className={className} />;
      case 'youtube':
        return <Youtube className={className} />;
      case 'instagram':
        return <Instagram className={className} />;
      case 'twitter':
        return <Twitter className={className} />;
      case 'whatsapp':
        return <Phone className={className} />;
      case 'discord':
        return <MessageSquare className={className} />;
      default:
        return <Globe className={className} />;
    }
  };

  const getPlatformBadge = (platform: SocialPlatform) => {
    switch (platform) {
      case 'telegram':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-sky-500/20 text-sky-400 border border-sky-500/30">Telegram</span>;
      case 'youtube':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-rose-500/20 text-rose-400 border border-rose-500/30">YouTube</span>;
      case 'instagram':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30">Instagram</span>;
      case 'twitter':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-slate-700 text-slate-200 border border-slate-600">Twitter / X</span>;
      case 'whatsapp':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">WhatsApp</span>;
      case 'discord':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">Discord</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30">Diğer Web</span>;
    }
  };

  const handleOpenAddModal = () => {
    setEditingSocial(null);
    setFormData({
      platform: 'telegram',
      title: '',
      url: 'https://',
      badgeText: 'Resmi',
      followerCount: '',
      description: '',
      color: '#0284c7',
      active: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (social: SocialLink) => {
    setEditingSocial(social);
    setFormData({
      platform: social.platform,
      title: social.title,
      url: social.url,
      badgeText: social.badgeText || '',
      followerCount: social.followerCount || '',
      description: social.description || '',
      color: social.color || '#0284c7',
      active: social.active,
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.url.trim()) return;

    if (editingSocial) {
      onUpdateSocial(editingSocial.id, {
        platform: formData.platform,
        title: formData.title,
        url: formData.url,
        badgeText: formData.badgeText,
        followerCount: formData.followerCount,
        description: formData.description,
        color: formData.color,
        active: formData.active,
        updatedAt: new Date().toISOString().split('T')[0],
      });
    } else {
      onAddSocial({
        platform: formData.platform,
        title: formData.title,
        url: formData.url,
        badgeText: formData.badgeText,
        followerCount: formData.followerCount,
        description: formData.description,
        color: formData.color,
        active: formData.active,
        updatedAt: new Date().toISOString().split('T')[0],
      });
    }

    setIsModalOpen(false);
  };

  const filteredSocials = socialLinks.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (s.description && s.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPlatform = selectedPlatformFilter === 'all' || s.platform === selectedPlatformFilter;
    return matchesSearch && matchesPlatform;
  });

  const activeCount = socialLinks.filter(s => s.active).length;
  const passiveCount = socialLinks.length - activeCount;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 text-white p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div>
          <h2 className="text-xl font-black flex items-center gap-2">
            <Share2 className="w-5 h-5 text-cyan-400" />
            Sosyal Medya Hesapları Yönetim Paneli
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Sitede görüntülenen Telegram, YouTube, Instagram ve diğer sosyal medya linklerini ekleyin ve güncelleyin.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowResetConfirm(true)}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shrink-0"
            title="Varsayılan Sosyal Medya Verilerine Sıfırla"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Varsayılanları Yükle</span>
          </button>

          <button
            onClick={handleOpenAddModal}
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black rounded-xl shadow-lg transition-all flex items-center gap-2 shrink-0 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Hesap Ekle</span>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold">Toplam Hesap Sayısı</p>
            <h3 className="text-2xl font-black text-white mt-1">{socialLinks.length} <span className="text-xs font-bold text-slate-400">Adet</span></h3>
          </div>
          <div className="p-3 bg-slate-800/80 rounded-xl text-cyan-400 border border-slate-700/60">
            <Share2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold">Aktif (Sitede Yayında)</p>
            <h3 className="text-2xl font-black text-emerald-400 mt-1">{activeCount} <span className="text-xs font-bold text-slate-400">Kanal</span></h3>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20">
            <Eye className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-semibold">Pasif (Devre Dışı)</p>
            <h3 className="text-2xl font-black text-slate-400 mt-1">{passiveCount} <span className="text-xs font-bold text-slate-500">Kanal</span></h3>
          </div>
          <div className="p-3 bg-slate-800/80 rounded-xl text-slate-500 border border-slate-700/60">
            <EyeOff className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Platform Selector Dropdown Menu */}
        <div className="flex items-center gap-2">
          <label htmlFor="console-platform-filter-select" className="text-xs font-semibold text-slate-400 whitespace-nowrap">Platform:</label>
          <select
            id="console-platform-filter-select"
            value={selectedPlatformFilter}
            onChange={(e) => setSelectedPlatformFilter(e.target.value as SocialPlatform | 'all')}
            className="px-3 py-2 bg-slate-950 border border-slate-800 text-white rounded-xl text-xs font-bold focus:outline-none focus:border-cyan-500 cursor-pointer min-w-[160px]"
          >
            <option value="all">Tümü ({socialLinks.length})</option>
            {platformPresets.map(p => {
              const count = socialLinks.filter(s => s.platform === p.platform).length;
              return (
                <option key={p.platform} value={p.platform}>
                  {p.label} {count > 0 ? `(${count})` : ''}
                </option>
              );
            })}
          </select>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Hesap adı veya link ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Social Accounts Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSocials.map((social) => (
          <div
            key={social.id}
            className={`bg-slate-900 border rounded-2xl p-5 shadow-lg flex flex-col justify-between transition-all relative group ${
              social.active ? 'border-slate-800 hover:border-slate-700' : 'border-slate-800/50 opacity-60'
            }`}
          >
            <div>
              {/* Top row: Platform badge + Active toggle */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="p-2 rounded-xl text-white shadow-inner flex items-center justify-center shrink-0"
                    style={{ backgroundColor: social.color || '#0284c7' }}
                  >
                    {getPlatformIcon(social.platform, "w-4 h-4")}
                  </div>
                  {getPlatformBadge(social.platform)}
                </div>

                {/* Quick Toggle Active Switch */}
                <button
                  onClick={() => onToggleActive(social.id)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-black flex items-center gap-1.5 transition-all ${
                    social.active
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                      : 'bg-slate-800 text-slate-500 border border-slate-700 hover:bg-slate-700'
                  }`}
                  title={social.active ? 'Yayından Kaldır' : 'Yayına Al'}
                >
                  {social.active ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Aktif</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Pasif</span>
                    </>
                  )}
                </button>
              </div>

              {/* Title & Followers */}
              <div className="space-y-1 mb-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-black text-white truncate">{social.title}</h3>
                </div>

                {social.followerCount && (
                  <p className="text-xs font-semibold text-cyan-400 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{social.followerCount}</span>
                  </p>
                )}
              </div>

              {/* URL box */}
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 my-3 flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-300 truncate">{social.url}</span>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 text-slate-400 hover:text-cyan-400 transition-colors shrink-0"
                  title="Linke Git"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs">
              <span className="text-[10px] text-slate-500">
                Güncelleme: {social.updatedAt || 'Güncel'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEditModal(social)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl border border-slate-700 transition-colors flex items-center gap-1"
                >
                  <Pencil className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Düzenle</span>
                </button>

                <button
                  onClick={() => setSocialToDelete(social)}
                  className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl border border-rose-500/20 transition-colors"
                  title="Hesabı Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredSocials.length === 0 && (
          <div className="col-span-full py-12 text-center bg-slate-900 border border-slate-800 rounded-2xl text-slate-400">
            <Share2 className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <p className="text-sm font-bold">Aradığınız kriterlere uygun sosyal medya hesabı bulunamadı.</p>
            <p className="text-xs text-slate-500 mt-1">Yeni bir hesap ekleyebilir veya filtreleri temizleyebilirsiniz.</p>
          </div>
        )}
      </div>

      {/* ADD / EDIT SOCIAL MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in-95">
            {/* Modal Header */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Share2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">
                    {editingSocial ? 'Sosyal Medya Linkini Düzenle' : 'Yeni Sosyal Medya Hesabı Ekle'}
                  </h3>
                  <p className="text-xs text-slate-400">Sitede görünecek sosyal platform bilgilerini girin</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {/* Platform Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">
                  Platform Seçin
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {platformPresets.map((p) => {
                    const isSelected = formData.platform === p.platform;
                    return (
                      <button
                        key={p.platform}
                        type="button"
                        onClick={() => {
                          setFormData(prev => ({
                            ...prev,
                            platform: p.platform,
                            color: prev.color === '#0284c7' || prev.color === '#dc2626' || prev.color === '#e1306c' || prev.color === '#0f1419' || prev.color === '#16a34a' || prev.color === '#5865f2' || prev.color === '#d97706' ? p.defaultColor : prev.color,
                            title: prev.title || `${p.label} Kanalımız`
                          }));
                        }}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex flex-col items-center gap-1.5 ${
                          isSelected
                            ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-sm'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        {getPlatformIcon(p.platform, "w-5 h-5")}
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Başlık / Kanal Adı *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Telegram Resmi Kanalımız"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* URL Input */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Hedef URL (Link) *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://t.me/kanaliniz"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {/* Grid: Badge Text & Follower Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Rozet / Etiket (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Resmi Kanal, 7/24 Destek"
                    value={formData.badgeText}
                    onChange={(e) => setFormData({ ...formData, badgeText: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Takipçi / Abone Sayısı (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: 25.000 Üye"
                    value={formData.followerCount}
                    onChange={(e) => setFormData({ ...formData, followerCount: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Description Input */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Açıklama (Opsiyonel)
                </label>
                <textarea
                  rows={2}
                  placeholder="Örn: Resmi duyuru ve bilgilendirme kanalı"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              {/* Color Preset / Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Buton / Vurgu Rengi
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-28 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white font-mono"
                  />
                  <div className="flex items-center gap-1 overflow-x-auto">
                    {['#0284c7', '#dc2626', '#e1306c', '#0f1419', '#16a34a', '#5865f2', '#f59e0b'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setFormData({ ...formData, color: c })}
                        className="w-6 h-6 rounded-full border border-slate-700 shrink-0"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Switch */}
              <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Sitede Yayına Al</span>
                  <span className="text-[11px] text-slate-400">Bu sosyal medya hesabı sitede görüntülensin mi?</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="w-5 h-5 accent-cyan-500 rounded cursor-pointer"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs rounded-xl shadow-lg transition-transform active:scale-95 flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingSocial ? 'Kaydet' : 'Hesabı Ekle'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRM MODAL */}
      {socialToDelete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="p-3 bg-rose-500/10 rounded-2xl border border-rose-500/20">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">Sosyal Medya Hesabını Sil</h3>
                <p className="text-xs text-slate-400">Bu işlem geri alınamaz</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
              <strong className="text-white">{socialToDelete.title}</strong> hesabını silmek istediğinizden emin misiniz?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSocialToDelete(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl"
              >
                İptal
              </button>
              <button
                onClick={() => {
                  onDeleteSocial(socialToDelete.id);
                  setSocialToDelete(null);
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs rounded-xl shadow-lg"
              >
                Evet, Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET CONFIRM MODAL */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">Varsayılanları Yükle</h3>
                <p className="text-xs text-slate-400">Sosyal medya listesi sıfırlanacak</p>
              </div>
            </div>

            <p className="text-xs text-slate-300">
              Tüm sosyal medya listesini ilk varsayılan listeye sıfırlamak istediğinizden emin misiniz?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl"
              >
                İptal
              </button>
              <button
                onClick={() => {
                  onResetSocials();
                  setShowResetConfirm(false);
                }}
                className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl shadow-lg"
              >
                Evet, Sıfırla
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
