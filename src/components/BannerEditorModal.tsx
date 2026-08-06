import React, { useState, useEffect } from 'react';
import { Banner, SponsorTier, BannerPosition, BannerAnimation, BannerType } from '../types';
import { X, Crown, Star, ShieldCheck, Link as LinkIcon, Check } from 'lucide-react';

interface BannerEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (banner: Omit<Banner, 'id' | 'createdAt' | 'impressions' | 'clicks'>) => void;
  editingBanner?: Banner | null;
  initialTier?: SponsorTier;
  initialPosition?: BannerPosition;
}

export const BannerEditorModal: React.FC<BannerEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingBanner,
  initialTier = 'ana',
  initialPosition = 'auto',
}) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [advertiserName, setAdvertiserName] = useState('');
  const [tier, setTier] = useState<SponsorTier>(initialTier);
  const [position, setPosition] = useState<BannerPosition>(initialPosition);
  const [type, setType] = useState<BannerType>('custom_builder');
  const [imageUrl, setImageUrl] = useState('');
  const [targetUrl, setTargetUrl] = useState('https://');
  const [bgColor, setBgColor] = useState('from-indigo-600 to-purple-800');
  const [textColor, setTextColor] = useState('#ffffff');
  const [buttonText, setButtonText] = useState('Sponsoru Ziyaret Et');
  const [buttonBg, setButtonBg] = useState('#ffffff');
  const [buttonTextColor, setButtonTextColor] = useState('#0f172a');
  const [badgeText, setBadgeText] = useState('');
  const [customHtml, setCustomHtml] = useState('');
  const [animation, setAnimation] = useState<BannerAnimation>('none');
  const [category, setCategory] = useState('Bahis & Casino');

  useEffect(() => {
    if (editingBanner) {
      setTitle(editingBanner.title || '');
      setSubtitle(editingBanner.subtitle || '');
      setAdvertiserName(editingBanner.advertiserName || '');
      setTier(editingBanner.tier || initialTier);
      setPosition(editingBanner.position || 'auto');
      setType(editingBanner.type || 'custom_builder');
      setImageUrl(editingBanner.imageUrl || '');
      setTargetUrl(editingBanner.targetUrl || 'https://');
      setBgColor(editingBanner.bgColor || 'from-indigo-600 to-purple-800');
      setTextColor(editingBanner.textColor || '#ffffff');
      setButtonText(editingBanner.buttonText || 'BONUS AL');
      setButtonBg(editingBanner.buttonBg || '#ffffff');
      setButtonTextColor(editingBanner.buttonTextColor || '#0f172a');
      setBadgeText(editingBanner.badgeText || '');
      setCustomHtml(editingBanner.customHtml || '');
      setAnimation(editingBanner.animation || 'none');
      setCategory(editingBanner.category || 'Sponsor');
    } else {
      setTitle('');
      setSubtitle('');
      setAdvertiserName('');
      setTier(initialTier);
      setPosition(initialPosition);
      setType('custom_builder');
      setImageUrl('');
      setTargetUrl('https://');
      setBgColor('from-slate-800 to-slate-900');
      setTextColor('#ffffff');
      setButtonText('BONUS AL');
      setBadgeText('');
      setCustomHtml('');
      setAnimation('none');
      setCategory('Sponsor');
    }
  }, [editingBanner, initialTier, initialPosition, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title && type !== 'html') return;

    onSave({
      title: title || 'Yeni Sponsor Reklamı',
      subtitle,
      advertiserName: advertiserName || 'Sponsor Firma',
      tier,
      position,
      type,
      imageUrl,
      targetUrl: targetUrl || 'https://example.com',
      bgColor,
      textColor,
      buttonText: buttonText || 'BONUS AL',
      buttonBg,
      buttonTextColor,
      badgeText: badgeText || (tier === 'ana' ? '👑 ANA SPONSOR' : tier === 'vip' ? '⭐ VIP SPONSOR' : '🛡️ GÜVENİLİR'),
      customHtml,
      active: true,
      animation,
      verified: true,
      category,
    });

    onClose();
  };

  const presetGradients = [
    { label: '✨ Primary Tema Gradyanı', val: 'linear-gradient(135deg, rgba(var(--primary), 1) 0%, transparent 65%)' },
    { label: 'Altın & Turuncu (Ana Sponsor)', val: 'from-amber-500 via-orange-600 to-red-700' },
    { label: 'Gece Mavisi (Karanlık)', val: 'from-slate-900 via-indigo-950 to-blue-900' },
    { label: 'İndigo & Mor (VIP)', val: 'from-indigo-600 via-purple-700 to-pink-800' },
    { label: 'Zümrüt Yeşil (Güvenilir)', val: 'from-emerald-600 via-teal-700 to-cyan-900' },
    { label: 'Koyu Gri / Siyah', val: 'from-slate-800 to-slate-900' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white text-slate-900 rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-100 text-sky-800 border border-sky-200">
              <Crown className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900">
                {editingBanner ? 'Sponsor Reklamını Düzenle' : 'Yeni Sponsor Reklamı Oluştur'}
              </h3>
              <p className="text-xs text-slate-500">Web sitenizde yayınlanacak banner detaylarını belirleyin.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Sponsor Tier Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Sponsorluk Seviyesi (Kategori)</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setTier('ana')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-xs font-bold ${
                  tier === 'ana'
                    ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Crown className="w-5 h-5 text-amber-600" />
                <span>Ana Sponsor</span>
              </button>

              <button
                type="button"
                onClick={() => setTier('vip')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-xs font-bold ${
                  tier === 'vip'
                    ? 'border-purple-500 bg-purple-50 text-purple-900 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Star className="w-5 h-5 text-purple-600" />
                <span>VIP Sponsor</span>
              </button>

              <button
                type="button"
                onClick={() => setTier('guvenilir')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-xs font-bold ${
                  tier === 'guvenilir'
                    ? 'border-sky-500 bg-sky-50 text-sky-900 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ShieldCheck className="w-5 h-5 text-sky-600" />
                <span>Güvenilir Sponsor</span>
              </button>
            </div>
          </div>

          {/* Position Choice with Wireframe SVGs */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
              <label className="block text-xs font-bold text-slate-700">
                Yerleşim Alanı ve Konum Seçimi <span className="text-slate-400 font-medium">(İsteğe Bağlı)</span>
              </label>
              <span className="text-[10px] text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200 shrink-0">
                Seçim yapılmazsa Sponsorluk Seviyesine göre vitrinde olur
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {/* Position 1: Top Leaderboard */}
              <button
                type="button"
                onClick={() => setPosition(position === 'top_leaderboard' ? 'auto' : 'top_leaderboard')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-left ${
                  position === 'top_leaderboard'
                    ? 'border-sky-600 bg-sky-50/80 text-sky-900 ring-1 ring-sky-600 shadow-2xs'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <svg className="w-8 h-8 rounded-md border border-slate-200 bg-white p-0.5 shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="1" width="30" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <line x1="1" y1="7" x2="31" y2="7" stroke="#CBD5E1" strokeWidth="1"/>
                  <rect x="3" y="9" width="26" height="5" rx="1" fill={position === 'top_leaderboard' ? '#0284C7' : '#94A3B8'} />
                  <rect x="3" y="16" width="17" height="12" rx="1" fill="#E2E8F0" />
                  <rect x="22" y="16" width="7" height="12" rx="1" fill="#E2E8F0" />
                </svg>
                <span className="text-[11px] font-bold text-center leading-tight">Üst Tepe Banner</span>
              </button>

              {/* Position 2: Right Skyscraper */}
              <button
                type="button"
                onClick={() => setPosition(position === 'right_skyscraper' ? 'auto' : 'right_skyscraper')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-left ${
                  position === 'right_skyscraper'
                    ? 'border-sky-600 bg-sky-50/80 text-sky-900 ring-1 ring-sky-600 shadow-2xs'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <svg className="w-8 h-8 rounded-md border border-slate-200 bg-white p-0.5 shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="1" width="30" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <line x1="1" y1="7" x2="31" y2="7" stroke="#CBD5E1" strokeWidth="1"/>
                  <rect x="3" y="9" width="18" height="19" rx="1" fill="#E2E8F0" />
                  <rect x="23" y="9" width="6" height="19" rx="1" fill={position === 'right_skyscraper' ? '#0284C7' : '#94A3B8'} />
                </svg>
                <span className="text-[11px] font-bold text-center leading-tight">Sağ Kule (VIP)</span>
              </button>

              {/* Position 3: Main Grid */}
              <button
                type="button"
                onClick={() => setPosition(position === 'main_grid' ? 'auto' : 'main_grid')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-left ${
                  position === 'main_grid'
                    ? 'border-sky-600 bg-sky-50/80 text-sky-900 ring-1 ring-sky-600 shadow-2xs'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <svg className="w-8 h-8 rounded-md border border-slate-200 bg-white p-0.5 shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="1" width="30" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <line x1="1" y1="7" x2="31" y2="7" stroke="#CBD5E1" strokeWidth="1"/>
                  <rect x="3" y="9" width="26" height="8" rx="1" fill={position === 'main_grid' ? '#0284C7' : '#94A3B8'} />
                  <rect x="3" y="19" width="12" height="9" rx="1" fill="#E2E8F0" />
                  <rect x="17" y="19" width="12" height="9" rx="1" fill="#E2E8F0" />
                </svg>
                <span className="text-[11px] font-bold text-center leading-tight">Vitrin Kartı</span>
              </button>

              {/* Position 4: Bottom Mobile Sticky */}
              <button
                type="button"
                onClick={() => setPosition(position === 'bottom_mobile_sticky' ? 'auto' : 'bottom_mobile_sticky')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-left ${
                  position === 'bottom_mobile_sticky'
                    ? 'border-sky-600 bg-sky-50/80 text-sky-900 ring-1 ring-sky-600 shadow-2xs'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <svg className="w-8 h-8 rounded-md border border-slate-200 bg-white p-0.5 shrink-0" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="7" y="1" width="18" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5"/>
                  <rect x="9" y="4" width="14" height="18" rx="1" fill="#E2E8F0" />
                  <rect x="9" y="23" width="14" height="5" rx="1" fill={position === 'bottom_mobile_sticky' ? '#0284C7' : '#94A3B8'} />
                </svg>
                <span className="text-[11px] font-bold text-center leading-tight">Mobil Yapışkan</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Firma / Reklam Veren Adı</label>
            <input
              type="text"
              placeholder="Örn: Marsbahis"
              value={advertiserName}
              onChange={(e) => setAdvertiserName(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-600"
            />
          </div>

          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sponsor Başlığı *</label>
              <input
                type="text"
                required
                placeholder="Örn: Tipobet"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
              <input
                type="text"
                placeholder="Örn: Bahis & Casino"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-600"
              />
            </div>
          </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bonus Teklifi / Alt Başlık</label>
                <textarea
                  rows={2}
                  placeholder="Örn: 1000₺ DENEME BONUSU veya 50 FREESPİN"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-600"
                />
              </div>

              {/* Target URL & Image URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Bağlantı (URL)</label>
                  <div className="relative">
                    <LinkIcon className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="url"
                      required
                      placeholder="https://sponsor-link.com"
                      value={targetUrl}
                      onChange={(e) => setTargetUrl(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Görsel URL (İsteğe Bağlı)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-600"
                  />
                </div>
              </div>

              {/* Button & Animation Customizer */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Buton Metni</label>
                  <input
                    type="text"
                    value={buttonText}
                    onChange={(e) => setButtonText(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Rozet Metni</label>
                  <input
                    type="text"
                    placeholder="Örn: 1000₺ BONUS"
                    value={badgeText}
                    onChange={(e) => setBadgeText(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Animasyon Efekti</label>
                  <select
                    value={animation}
                    onChange={(e) => setAnimation(e.target.value as BannerAnimation)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-semibold"
                  >
                    <option value="none">Animasyonsuz (Sadece Hover)</option>
                    <option value="shine">✨ Işık Huzmesi (Shimmer Sweep)</option>
                    <option value="glow">🌟 Neon Aura Glow (Breathing Halo)</option>
                    <option value="pulse">💓 Nabız & Büyüme (Pulse Breath)</option>
                    <option value="bounce">🎈 Yumuşak Süzülme (Gentle Levitation)</option>
                  </select>
                </div>
              </div>

              {/* Color Preset Palette */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">Arka Plan Renk Teması & Gradyan</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {presetGradients.map((g, i) => {
                    const isCssGrad = g.val.includes('gradient');
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setBgColor(g.val)}
                        style={isCssGrad ? { background: g.val } : {}}
                        className={`p-2 rounded-xl text-[11px] font-bold border transition-all text-left ${
                          isCssGrad ? '' : `bg-gradient-to-r ${g.val}`
                        } text-white ${
                          bgColor === g.val ? 'border-sky-600 ring-2 ring-sky-600' : 'border-slate-300 opacity-90 hover:opacity-100'
                        }`}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2">
                  <input
                    type="text"
                    placeholder="Özel CSS Gradyanı (Örn: linear-gradient(...))"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-mono"
                  />
                </div>
              </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-slate-200 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold text-xs rounded-xl shadow transition-transform active:scale-95 flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{editingBanner ? 'Değişiklikleri Kaydet' : 'Sponsor Reklamını Kaydet & Yayınla'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
