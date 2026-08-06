import React, { useState } from 'react';
import { SocialLink, SocialPlatform } from '../types';
import { 
  Share2, 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff, 
  Edit3, 
  ExternalLink, 
  Search, 
  Send, 
  Youtube, 
  Instagram, 
  Twitter, 
  MessageSquare, 
  PhoneCall, 
  Globe, 
  X, 
  RotateCcw,
  Check,
  Users,
  Sparkles
} from 'lucide-react';

interface SocialLinksManagerProps {
  socialLinks: SocialLink[];
  onAddSocialLink: (link: Omit<SocialLink, 'id'>) => void;
  onUpdateSocialLink: (id: string, updated: Partial<SocialLink>) => void;
  onDeleteSocialLink: (id: string) => void;
  onToggleActive: (id: string) => void;
  onResetSocials?: () => void;
}

export const SocialLinksManager: React.FC<SocialLinksManagerProps> = ({
  socialLinks,
  onAddSocialLink,
  onUpdateSocialLink,
  onDeleteSocialLink,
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
        return <PhoneCall className={className} />;
      case 'discord':
        return <MessageSquare className={className} />;
      default:
        return <Globe className={className} />;
    }
  };

  const getPlatformBadge = (platform: SocialPlatform) => {
    switch (platform) {
      case 'telegram':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-sky-50 text-sky-800 border border-sky-200">Telegram</span>;
      case 'youtube':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-rose-50 text-rose-800 border border-rose-200">YouTube</span>;
      case 'instagram':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-fuchsia-50 text-fuchsia-800 border border-fuchsia-200">Instagram</span>;
      case 'twitter':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-800 border border-slate-200">Twitter / X</span>;
      case 'whatsapp':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">WhatsApp</span>;
      case 'discord':
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-800 border border-indigo-200">Discord</span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">Diğer Web</span>;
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

    const formattedUrl = formData.url.trim().startsWith('http') ? formData.url.trim() : `https://${formData.url.trim()}`;

    if (editingSocial) {
      onUpdateSocialLink(editingSocial.id, {
        platform: formData.platform,
        title: formData.title.trim(),
        url: formattedUrl,
        badgeText: formData.badgeText.trim(),
        followerCount: formData.followerCount.trim(),
        description: formData.description.trim(),
        color: formData.color,
        active: formData.active,
        updatedAt: new Date().toISOString().split('T')[0],
      });
    } else {
      onAddSocialLink({
        platform: formData.platform,
        title: formData.title.trim(),
        url: formattedUrl,
        badgeText: formData.badgeText.trim(),
        followerCount: formData.followerCount.trim(),
        description: formData.description.trim(),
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
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-1">
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl text-sky-700 shrink-0">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Sosyal Medya & İletişim Kanalları
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Sitede görüntülenen Telegram, YouTube, Instagram ve diğer tüm iletişim linklerini ekleyin, düzenleyin.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {onResetSocials && (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 shrink-0"
              title="Varsayılan Sosyal Medya Verilerine Sıfırla"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Varsayılanları Yükle</span>
            </button>
          )}

          <button
            onClick={handleOpenAddModal}
            className="px-4 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 shrink-0 active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Yeni Sosyal Medya Ekle</span>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold">Toplam Sosyal Medya</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{socialLinks.length} <span className="text-xs font-semibold text-slate-500">Adet</span></h3>
          </div>
          <div className="p-3 bg-sky-50 rounded-xl text-sky-700 border border-sky-100">
            <Share2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold">Aktif (Yayında)</p>
            <h3 className="text-2xl font-black text-emerald-600 mt-1">{activeCount} <span className="text-xs font-semibold text-slate-500">Kanal</span></h3>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 border border-emerald-100">
            <Eye className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold">Pasif (Gizli)</p>
            <h3 className="text-2xl font-black text-slate-400 mt-1">{passiveCount} <span className="text-xs font-semibold text-slate-400">Kanal</span></h3>
          </div>
          <div className="p-3 bg-slate-100 rounded-xl text-slate-500 border border-slate-200">
            <EyeOff className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Platform Selector Dropdown Menu */}
        <div className="flex items-center gap-2">
          <label htmlFor="platform-filter-select" className="text-xs font-semibold text-slate-500 whitespace-nowrap">Platform:</label>
          <select
            id="platform-filter-select"
            value={selectedPlatformFilter}
            onChange={(e) => setSelectedPlatformFilter(e.target.value as SocialPlatform | 'all')}
            className="px-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-sky-600 cursor-pointer min-w-[160px]"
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
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Kanal adı veya link ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-600 font-medium"
          />
        </div>
      </div>

      {/* Social Accounts Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSocials.map((social) => (
          <div
            key={social.id}
            className={`bg-white border rounded-2xl p-5 shadow-xs flex flex-col justify-between transition-all relative group ${
              social.active ? 'border-slate-200/90 hover:border-slate-300' : 'border-slate-200/50 opacity-60'
            }`}
          >
            <div>
              {/* Top row: Platform badge + Active toggle */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="p-2 rounded-xl text-white shadow-xs flex items-center justify-center shrink-0"
                    style={{ backgroundColor: social.color || '#0284c7' }}
                  >
                    {getPlatformIcon(social.platform, "w-4 h-4")}
                  </div>
                  {getPlatformBadge(social.platform)}
                </div>

                {/* Quick Toggle Active Switch */}
                <button
                  onClick={() => onToggleActive(social.id)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                    social.active
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                      : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                  }`}
                  title={social.active ? 'Yayından Kaldır' : 'Yayına Al'}
                >
                  {social.active ? (
                    <>
                      <Eye className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Aktif</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                      <span>Pasif</span>
                    </>
                  )}
                </button>
              </div>

              {/* Title & Followers */}
              <div className="space-y-1 mb-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 truncate">{social.title}</h3>
                </div>

                {social.followerCount && (
                  <p className="text-xs font-semibold text-sky-700 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{social.followerCount}</span>
                  </p>
                )}
              </div>

              {/* URL box */}
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80 my-3 flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-700 truncate">{social.url}</span>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1 text-slate-400 hover:text-sky-700 transition-colors shrink-0"
                  title="Linke Git"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
              <span className="text-[10px] text-slate-400">
                Güncelleme: {social.updatedAt || 'Güncel'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenEditModal(social)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl border border-slate-200 transition-colors flex items-center gap-1"
                >
                  <Edit3 className="w-3.5 h-3.5 text-sky-700" />
                  <span>Düzenle</span>
                </button>

                <button
                  onClick={() => setSocialToDelete(social)}
                  className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-200 transition-colors"
                  title="Hesabı Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredSocials.length === 0 && (
          <div className="col-span-full py-12 text-center bg-white border border-slate-200/90 rounded-2xl text-slate-500">
            <Share2 className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-bold">Aradığınız kriterlere uygun sosyal medya hesabı bulunamadı.</p>
            <p className="text-xs text-slate-400 mt-1">Yeni bir hesap ekleyebilir veya filtreleri temizleyebilirsiniz.</p>
          </div>
        )}
      </div>

      {/* ADD / EDIT SOCIAL MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white text-slate-900 rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden my-8">
            {/* Modal Header */}
            <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-sky-100 text-sky-800 border border-sky-200">
                  <Share2 className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {editingSocial ? 'Sosyal Medya Linkini Düzenle' : 'Yeni Sosyal Medya Hesabı Ekle'}
                  </h3>
                  <p className="text-xs text-slate-500">Sitede görünecek sosyal platform bilgilerini girin</p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleFormSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {/* Platform Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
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
                            ? 'bg-sky-50 border-sky-500 text-sky-900 shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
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
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Başlık / Kanal Adı *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Telegram Resmi Kanalımız"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              </div>

              {/* URL Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hedef URL (Link) *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://t.me/kanaliniz"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                />
              </div>

              {/* Grid: Badge Text & Follower Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Rozet / Etiket (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Resmi Kanal, 7/24 Destek"
                    value={formData.badgeText}
                    onChange={(e) => setFormData({ ...formData, badgeText: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Takipçi / Abone Sayısı (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: 25.000 Üye"
                    value={formData.followerCount}
                    onChange={(e) => setFormData({ ...formData, followerCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
                  />
                </div>
              </div>

              {/* Description Input */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Açıklama (Opsiyonel)
                </label>
                <textarea
                  rows={2}
                  placeholder="Örn: Resmi duyuru ve bilgilendirme kanalı"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 resize-none"
                />
              </div>

              {/* Color Preset / Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Buton / Vurgu Rengi
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-300 cursor-pointer shrink-0"
                  />
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                    className="w-28 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono text-slate-900 focus:outline-none focus:border-sky-500"
                  />
                  <div className="flex items-center gap-1 overflow-x-auto">
                    {['#0284c7', '#dc2626', '#e1306c', '#0f1419', '#16a34a', '#5865f2', '#f59e0b'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setFormData({ ...formData, color: c })}
                        className="w-6 h-6 rounded-full border border-slate-300 shrink-0 hover:scale-105 transition-transform"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Switch */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Sitede Yayına Al</span>
                  <span className="text-[11px] text-slate-500">Bu sosyal medya hesabı sitede görüntülensin mi?</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="w-5 h-5 accent-sky-600 rounded cursor-pointer"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-transform active:scale-95 flex items-center gap-1.5"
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
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4 text-slate-900">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="p-3 bg-rose-50 rounded-2xl border border-rose-200">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Sosyal Medya Hesabını Sil</h3>
                <p className="text-xs text-slate-500">Bu işlem geri alınamaz</p>
              </div>
            </div>

            <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <strong className="text-slate-900">{socialToDelete.title}</strong> hesabını silmek istediğinizden emin misiniz?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSocialToDelete(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
              >
                İptal
              </button>
              <button
                onClick={() => {
                  onDeleteSocialLink(socialToDelete.id);
                  setSocialToDelete(null);
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                Evet, Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET CONFIRM MODAL */}
      {showResetConfirm && onResetSocials && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-6 shadow-2xl space-y-4 text-slate-900">
            <div className="flex items-center gap-3 text-amber-600">
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Varsayılanları Yükle</h3>
                <p className="text-xs text-slate-500">Sosyal medya listesi sıfırlanacak</p>
              </div>
            </div>

            <p className="text-xs text-slate-600">
              Tüm sosyal medya listesini ilk varsayılan listeye sıfırlamak istediğinizden emin misiniz?
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
              >
                İptal
              </button>
              <button
                onClick={() => {
                  onResetSocials();
                  setShowResetConfirm(false);
                }}
                className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs"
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
