import React, { useState } from 'react';
import { Banner, SlotConfig, getEffectivePosition } from '../types';
import { Settings, Plus, Trash2, Eye, EyeOff, Crown, Star, ShieldCheck, Sliders, Pencil, Search, RotateCcw, Smartphone, Share2 } from 'lucide-react';

interface AdManagerConsoleProps {
  banners: Banner[];
  config: SlotConfig;
  onUpdateConfig: (newConfig: SlotConfig) => void;
  onToggleActive: (bannerId: string) => void;
  onDeleteBanner: (bannerId: string) => void;
  onOpenAddModal: (tierOrPos?: any) => void;
  onOpenEditModal?: (banner: Banner) => void;
  onUpdateBanner?: (bannerId: string, updatedFields: Partial<Banner>) => void;
  onResetData?: () => void;
}

export const AdManagerConsole: React.FC<AdManagerConsoleProps> = ({
  banners,
  config,
  onUpdateConfig,
  onToggleActive,
  onDeleteBanner,
  onOpenAddModal,
  onOpenEditModal,
  onUpdateBanner,
  onResetData,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTierFilter, setSelectedTierFilter] = useState<'all' | 'ana' | 'vip' | 'guvenilir'>('all');
  const [bannerToDelete, setBannerToDelete] = useState<Banner | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const filteredBanners = banners.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.advertiserName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (b.badgeText && b.badgeText.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTier = selectedTierFilter === 'all' || b.tier === selectedTierFilter;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-1">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-sky-600" />
            Reklam & Sponsor Yönetimi
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Mevcut sponsor bannerlarını ekleyin, düzenleyin, kule genişliklerini ve reklam alanlarını yönetin.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onResetData && (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 shrink-0"
              title="Varsayılan Sponsor Verilerine Sıfırla"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Verileri Sıfırla</span>
            </button>
          )}
          <button
            onClick={() => onOpenAddModal()}
            className="px-4 py-2 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 shrink-0 self-start sm:self-auto active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Yeni Sponsor Ekle</span>
          </button>
        </div>
      </div>

      {/* SLOT CONFIGURATION PANEL */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-6">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <Sliders className="w-4 h-4 text-sky-600" />
          Banner Yerleşim ve Kule Ayarları
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Deneme Bonusları Slider Toggle */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Wireframe SVG for Deneme Bonusları Slider */}
              <svg className="w-10 h-10 rounded-lg border border-slate-200 bg-white p-0.5 shrink-0 shadow-2xs" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="30" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5"/>
                <line x1="1" y1="7" x2="31" y2="7" stroke="#CBD5E1" strokeWidth="1"/>
                {/* 3 Slider Cards Wireframe */}
                <rect x="3" y="9" width="8" height="7" rx="1" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
                <rect x="12" y="9" width="8" height="7" rx="1" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
                <rect x="21" y="9" width="8" height="7" rx="1" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
                <rect x="3" y="18" width="17" height="10" rx="1" fill="#E2E8F0" />
                <rect x="22" y="18" width="7" height="10" rx="1" fill="#E2E8F0" />
              </svg>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Crown className="w-3.5 h-3.5 text-amber-500" /> Deneme Bonusları Slider
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Üst Bölüm İnteraktif Slider</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.topLeaderboardEnabled}
              onChange={(e) => onUpdateConfig({ ...config, topLeaderboardEnabled: e.target.checked })}
              className="w-4 h-4 accent-sky-600 rounded cursor-pointer shrink-0"
            />
          </div>

          {/* Right Skyscraper Toggle */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Wireframe SVG for Right Skyscraper */}
              <svg className="w-10 h-10 rounded-lg border border-slate-200 bg-white p-0.5 shrink-0 shadow-2xs" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="30" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5"/>
                <line x1="1" y1="7" x2="31" y2="7" stroke="#CBD5E1" strokeWidth="1"/>
                <rect x="3" y="9" width="18" height="19" rx="1" fill="#E2E8F0" />
                {/* Highlighted Right Column */}
                <rect x="23" y="9" width="6" height="19" rx="1" fill="#9333EA" stroke="#7E22CE" strokeWidth="1" />
              </svg>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Star className="w-3.5 h-3.5 text-purple-500" /> Sağ Kule (VIP)
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Sağ Sabit Reklam Sütunu</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.rightEnabled}
              onChange={(e) => onUpdateConfig({ ...config, rightEnabled: e.target.checked })}
              className="w-4 h-4 accent-sky-600 rounded cursor-pointer shrink-0"
            />
          </div>

          {/* Mobile Bottom Sticky Toggle */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Wireframe SVG for Mobile Bottom Sticky */}
              <svg className="w-10 h-10 rounded-lg border border-slate-200 bg-white p-0.5 shrink-0 shadow-2xs" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="7" y="1" width="18" height="30" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5"/>
                <rect x="9" y="4" width="14" height="18" rx="1" fill="#E2E8F0" />
                {/* Highlighted Bottom Sticky Bar */}
                <rect x="9" y="23" width="14" height="5" rx="1" fill="#0284C7" stroke="#0369A1" strokeWidth="1" />
              </svg>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Smartphone className="w-3.5 h-3.5 text-sky-600" /> Mobil Alt Yapışkan
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Mobil Ekran Altı Bandı</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.mobileBottomStickyEnabled}
              onChange={(e) => onUpdateConfig({ ...config, mobileBottomStickyEnabled: e.target.checked })}
              className="w-4 h-4 accent-sky-600 rounded cursor-pointer shrink-0"
            />
          </div>

          {/* Sol Menü Resmi Kanallarımız Toggle */}
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg border border-slate-200 bg-sky-50 p-2 shrink-0 flex items-center justify-center text-sky-600">
                <Share2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <Share2 className="w-3.5 h-3.5 text-sky-600" /> Resmi Kanallarımız
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Sol menüdeki sosyal kanalları göster/gizle</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.officialChannelsEnabled !== false}
              onChange={(e) => onUpdateConfig({ ...config, officialChannelsEnabled: e.target.checked })}
              className="w-4 h-4 accent-sky-600 rounded cursor-pointer shrink-0"
            />
          </div>
        </div>

        {/* Widths and Rotation Speed */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Sağ Kule Genişliği ({config.rightWidth}px)
            </label>
            <select
              value={config.rightWidth}
              onChange={(e) => onUpdateConfig({ ...config, rightWidth: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
            >
              <option value={180}>180px (Dar Kule)</option>
              <option value={220}>220px (Standart Kule)</option>
              <option value={260}>260px (Geniş Kule)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Otomatik Döndürme Süresi
            </label>
            <select
              value={config.rotationIntervalSec}
              onChange={(e) => onUpdateConfig({ ...config, rotationIntervalSec: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
            >
              <option value={5}>5 Saniye</option>
              <option value={7}>7 Saniye (Önerilen)</option>
              <option value={10}>10 Saniye</option>
              <option value={15}>15 Saniye</option>
            </select>
          </div>
        </div>
      </div>

      {/* BANNER LIST TABLE */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs space-y-4">
        
        {/* Table Header Controls: Search & Filter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Tüm Sponsor Banner Listesi ({filteredBanners.length} / {banners.length})
          </h3>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Sponsor ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-sky-600"
              />
            </div>

            {/* Tier Filter */}
            <select
              value={selectedTierFilter}
              onChange={(e) => setSelectedTierFilter(e.target.value as any)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-bold"
            >
              <option value="all">Tüm Seviyeler</option>
              <option value="ana">Ana Sponsorlar</option>
              <option value="vip">VIP Sponsorlar</option>
              <option value="guvenilir">Güvenilir Sponsorlar</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5 rounded-l-xl">Sponsor / Başlık</th>
                <th className="p-3.5">Seviye</th>
                <th className="p-3.5">Konum</th>
                <th className="p-3.5">Gösterim</th>
                <th className="p-3.5">Tıklama</th>
                <th className="p-3.5">CTR</th>
                <th className="p-3.5">Durum</th>
                <th className="p-3.5 rounded-r-xl text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBanners.map((b) => {
                const ctr = b.impressions > 0 ? ((b.clicks / b.impressions) * 100).toFixed(1) : '0.0';
                return (
                  <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-bold text-slate-900">
                      <div className="flex items-center gap-2.5">
                        {b.imageUrl ? (
                          <img src={b.imageUrl} alt={b.title} className="w-7 h-7 object-contain rounded-md bg-slate-100 p-0.5 border border-slate-200 shrink-0" />
                        ) : null}
                        <div>
                          <div className="text-slate-900 font-bold">{b.title}</div>
                          <div className="text-[10px] text-slate-500 font-normal">{b.advertiserName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5">
                      {onUpdateBanner ? (
                        <select
                          value={b.tier}
                          onChange={(e) => onUpdateBanner(b.id, { tier: e.target.value as any })}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase cursor-pointer border focus:outline-none ${
                            b.tier === 'ana' ? 'bg-amber-50 text-amber-900 border-amber-300' :
                            b.tier === 'vip' ? 'bg-purple-50 text-purple-900 border-purple-300' :
                            'bg-sky-50 text-sky-900 border-sky-300'
                          }`}
                        >
                          <option value="ana">👑 Ana Sponsor</option>
                          <option value="vip">⭐ VIP Sponsor</option>
                          <option value="guvenilir">🛡️ Güvenilir Sponsor</option>
                        </select>
                      ) : (
                        <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                          b.tier === 'ana' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                          b.tier === 'vip' ? 'bg-indigo-100 text-indigo-800 border border-indigo-200' :
                          'bg-sky-100 text-sky-800 border border-sky-200'
                        }`}>
                          {b.tier === 'ana' ? 'Ana' : b.tier === 'vip' ? 'VIP' : 'Güvenilir'}
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-[11px] font-semibold text-slate-600">
                      {onUpdateBanner ? (
                        <select
                          value={b.position || 'auto'}
                          onChange={(e) => onUpdateBanner(b.id, { position: e.target.value as any })}
                          className="px-2.5 py-1 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-[10px] font-bold cursor-pointer focus:outline-none focus:ring-1 focus:ring-sky-600"
                        >
                          <option value="auto">✨ Otomatik (Seviyeye Göre)</option>
                          <option value="top_leaderboard">Üst Tepe Banner (Slider)</option>
                          <option value="right_skyscraper">Sağ Sabit Banner (Kule)</option>
                          <option value="left_skyscraper">Sol Kule Banner</option>
                          <option value="main_grid">Vitrin Kartı</option>
                          <option value="bottom_mobile_sticky">Mobil Alt Yapışkan Band</option>
                        </select>
                      ) : (
                        b.position === 'auto' || !b.position ? (
                          <span className="text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-[10px]">
                            ✨ Otomatik ({b.tier === 'ana' ? 'Üst Tepe' : b.tier === 'vip' ? 'Sağ Kule' : 'Vitrin'})
                          </span>
                        ) : b.position === 'top_leaderboard' ? 'Üst Tepe Banner' :
                         b.position === 'right_skyscraper' ? 'Sağ Sabit Banner' :
                         b.position === 'left_skyscraper' ? 'Sol Kule' :
                         b.position === 'main_grid' ? 'Vitrin Kartı' :
                         b.position === 'bottom_mobile_sticky' ? 'Mobil Yapışkan' : b.position
                      )}
                    </td>
                    <td className="p-3.5 font-mono font-bold text-slate-900">{b.impressions.toLocaleString()}</td>
                    <td className="p-3.5 font-mono font-bold text-emerald-600">{b.clicks.toLocaleString()}</td>
                    <td className="p-3.5 font-mono font-bold text-sky-600">%{ctr}</td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                        b.active ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {b.active ? 'Aktif' : 'Pasif'}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {onOpenEditModal && (
                          <button
                            onClick={() => onOpenEditModal(b)}
                            className="p-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 transition-colors border border-sky-200"
                            title="Düzenle"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => onToggleActive(b.id)}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                          title={b.active ? 'Pasife Al' : 'Aktif Et'}
                        >
                          {b.active ? <EyeOff className="w-3.5 h-3.5 text-amber-600" /> : <Eye className="w-3.5 h-3.5 text-emerald-600" />}
                        </button>
                        <button
                          onClick={() => setBannerToDelete(b)}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors border border-rose-200"
                          title="Sil"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredBanners.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-6 text-center text-slate-500 text-xs">
                    Aranan kriterlere uygun sponsor bulunamadı.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {bannerToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-[#172033] border border-rose-500/30 rounded-3xl p-6 shadow-2xl space-y-5 text-white">
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-rose-500/20 border border-rose-500/40 rounded-2xl text-rose-400 shrink-0">
                <Trash2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">Sponsor Reklamı Silinsin mi?</h3>
                <p className="text-xs text-slate-400 mt-0.5">Bu işlem geri alınamaz.</p>
              </div>
            </div>

            <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300">
              <span className="font-bold text-amber-400">{bannerToDelete.title}</span> sponsor reklam kaydı sistemden ve listeden tamamen kaldırılacaktır.
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setBannerToDelete(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
              >
                İptal Et
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteBanner(bannerToDelete.id);
                  setBannerToDelete(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold shadow-lg shadow-rose-600/30 transition-all flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>Evet, Sil</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-[#172033] border border-amber-500/30 rounded-3xl p-6 shadow-2xl space-y-5 text-white">
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-amber-500/20 border border-amber-500/40 rounded-2xl text-amber-400 shrink-0">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">Sıfırlama Onayı</h3>
                <p className="text-xs text-slate-400 mt-0.5">Tüm veriler varsayılan örnek sponsorlara dönüştürülecek.</p>
              </div>
            </div>

            <div className="bg-[#0f172a] p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300">
              Eklediğiniz ve düzenlediğiniz tüm özel sponsor reklamları sıfırlanacaktır.
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
              >
                İptal Et
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onResetData) onResetData();
                  setShowResetConfirm(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold shadow-lg transition-all flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Evet, Sıfırla</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

