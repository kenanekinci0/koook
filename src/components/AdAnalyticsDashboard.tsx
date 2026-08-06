import React, { useState } from 'react';
import { Banner } from '../types';
import { 
  BarChart2, 
  TrendingUp, 
  MousePointer, 
  Eye, 
  Crown, 
  Star, 
  ShieldCheck,
  Search,
  ExternalLink,
  Filter,
  ArrowUpDown,
  Sparkles
} from 'lucide-react';

interface AdAnalyticsDashboardProps {
  banners: Banner[];
}

export const AdAnalyticsDashboard: React.FC<AdAnalyticsDashboardProps> = ({ banners }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState<'all' | 'ana' | 'vip' | 'guvenilir'>('all');
  const [sortBy, setSortBy] = useState<'impressions' | 'clicks' | 'ctr'>('impressions');

  const totalImpressions = banners.reduce((acc, b) => acc + b.impressions, 0);
  const totalClicks = banners.reduce((acc, b) => acc + b.clicks, 0);
  const avgCtr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '0.00';

  const anaCount = banners.filter(b => b.tier === 'ana').length;
  const vipCount = banners.filter(b => b.tier === 'vip').length;
  const guvenilirCount = banners.filter(b => b.tier === 'guvenilir').length;

  // Filter & Sort Banners
  const filteredBanners = banners
    .filter(b => {
      const matchesSearch = 
        b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.advertiserName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTier = tierFilter === 'all' || b.tier === tierFilter;
      return matchesSearch && matchesTier;
    })
    .sort((a, b) => {
      const ctrA = a.impressions > 0 ? (a.clicks / a.impressions) : 0;
      const ctrB = b.impressions > 0 ? (b.clicks / b.impressions) : 0;

      if (sortBy === 'clicks') return b.clicks - a.clicks;
      if (sortBy === 'ctr') return ctrB - ctrA;
      return b.impressions - a.impressions;
    });

  return (
    <div className="space-y-6">
      {/* Title Header Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-1">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-slate-700" />
            <span>Sponsor Reklam Performans ve Veri Analizi</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Mevcut sponsorlarınızın gerçek zamanlı gösterim, tıklama ve dönüşüm oranı verileri.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-700 text-xs font-semibold shrink-0">
          <Sparkles className="w-4 h-4 text-slate-500" />
          <span>Canlı Veri Takibi</span>
        </div>
      </div>

      {/* Metric Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Impressions */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Toplam Gösterim</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {totalImpressions.toLocaleString()}
            </h3>
            <span className="text-[11px] text-slate-600 font-medium flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> +12.4% Bu Hafta
            </span>
          </div>
          <div className="p-3 bg-slate-50 text-slate-600 rounded-xl border border-slate-200">
            <Eye className="w-5 h-5" />
          </div>
        </div>

        {/* Total Clicks */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Toplam Tıklama</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              {totalClicks.toLocaleString()}
            </h3>
            <span className="text-[11px] text-slate-600 font-medium flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> +8.1% Dönüşüm
            </span>
          </div>
          <div className="p-3 bg-slate-50 text-slate-600 rounded-xl border border-slate-200">
            <MousePointer className="w-5 h-5" />
          </div>
        </div>

        {/* Average CTR */}
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ortalama CTR</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">
              %{avgCtr}
            </h3>
            <span className="text-[11px] text-slate-500 font-medium mt-1 block">Tıklama / Gösterim Oranı</span>
          </div>
          <div className="p-3 bg-slate-50 text-slate-600 rounded-xl border border-slate-200">
            <BarChart2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Tier Overview Pills (Clean Neutral Cards, No Duplicate Icons) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-100 text-slate-700 rounded-xl shrink-0 border border-slate-200">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Ana Sponsorlar</p>
              <p className="text-[11px] text-slate-500">Üst Tepe Bannerları</p>
            </div>
          </div>
          <span className="text-base font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-xl border border-slate-200">
            {anaCount}
          </span>
        </div>

        <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-100 text-slate-700 rounded-xl shrink-0 border border-slate-200">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">VIP Sponsorlar</p>
              <p className="text-[11px] text-slate-500">Sağ Kule & Sabit Reklamlar</p>
            </div>
          </div>
          <span className="text-base font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-xl border border-slate-200">
            {vipCount}
          </span>
        </div>

        <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-slate-100 text-slate-700 rounded-xl shrink-0 border border-slate-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Güvenilir Sponsorlar</p>
              <p className="text-[11px] text-slate-500">Vitrin & Liste Kartları</p>
            </div>
          </div>
          <span className="text-base font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-xl border border-slate-200">
            {guvenilirCount}
          </span>
        </div>
      </div>

      {/* SPONSOR ADS ANALYTICS LIST */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
        {/* Header Controls: Title, Search, Filter & Sort */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Sponsorlu Reklamlar Veri Listesi ({filteredBanners.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Her bir sponsorun reklam görseli, seviyesi ve detaylı analiz verileri
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative min-w-[200px] flex-1 sm:flex-initial">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Sponsor ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs focus:outline-none focus:border-slate-500 font-medium"
              />
            </div>

            {/* Tier Filter */}
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value as any)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-semibold focus:outline-none"
            >
              <option value="all">Tüm Seviyeler</option>
              <option value="ana">Ana Sponsorlar</option>
              <option value="vip">VIP Sponsorlar</option>
              <option value="guvenilir">Güvenilir Sponsorlar</option>
            </select>

            {/* Sort Filter */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 text-slate-900 rounded-xl text-xs font-semibold focus:outline-none"
            >
              <option value="impressions">Sırala: Gösterim</option>
              <option value="clicks">Sırala: Tıklama</option>
              <option value="ctr">Sırala: CTR (%)</option>
            </select>
          </div>
        </div>

        {/* Stacked Vertical List */}
        <div className="space-y-3">
          {filteredBanners.map((b) => {
            const ctrNum = b.impressions > 0 ? (b.clicks / b.impressions) * 100 : 0;
            const ctrFormatted = ctrNum.toFixed(1);

            // Performance Rating
            const isHighPerformance = ctrNum >= 2.0 || b.clicks > 1000;
            const isMediumPerformance = ctrNum >= 0.8 && ctrNum < 2.0;

            return (
              <div
                key={b.id}
                className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-4 sm:p-5 transition-all shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                {/* LEFT SIDE: SPONSOR INFO & BADGES */}
                <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                  {/* Sponsor Thumbnail / Image */}
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    {b.imageUrl ? (
                      <img src={b.imageUrl} alt={b.title} className="w-full h-full object-contain rounded-lg" />
                    ) : (
                      <Crown className="w-6 h-6 text-slate-400" />
                    )}
                  </div>

                  {/* Title & Category & URL */}
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {b.title}
                      </h4>
                      <span className="text-xs text-slate-500 font-normal">
                        ({b.advertiserName})
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap text-[11px]">
                      {/* Tier Badge */}
                      <span className="px-2.5 py-0.5 rounded-md font-bold uppercase bg-slate-100 text-slate-700 border border-slate-200">
                        {b.tier === 'ana' ? 'Ana Sponsor' : b.tier === 'vip' ? 'VIP Sponsor' : 'Güvenilir'}
                      </span>

                      {/* Position Badge */}
                      <span className="bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md font-medium">
                        {b.position === 'auto' || !b.position ? 'Otomatik (Seviyeye Göre)' :
                         b.position === 'top_leaderboard' ? 'Üst Tepe Banner' :
                         b.position === 'right_skyscraper' ? 'Sağ Kule' :
                         b.position === 'left_skyscraper' ? 'Sol Kule' :
                         b.position === 'main_grid' ? 'Vitrin Kartı' :
                         b.position === 'bottom_mobile_sticky' ? 'Mobil Yapışkan' : b.position}
                      </span>

                      {/* Active Status */}
                      <span className={`px-2 py-0.5 rounded-md font-semibold ${
                        b.active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {b.active ? 'Aktif' : 'Pasif'}
                      </span>
                    </div>

                    {/* External Link */}
                    {b.targetUrl && (
                      <a
                        href={b.targetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-slate-900 font-medium hover:underline truncate max-w-xs"
                      >
                        <span>{b.targetUrl}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>

                {/* RIGHT SIDE: DETAILED ANALYTICS METRICS (Clean Table-like Cells without redundant icons) */}
                <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0">
                  {/* Metric 1: Gösterim */}
                  <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl min-w-[90px] text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                      Gösterim
                    </div>
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      {b.impressions.toLocaleString()}
                    </p>
                  </div>

                  {/* Metric 2: Tıklama */}
                  <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl min-w-[90px] text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                      Tıklama
                    </div>
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      {b.clicks.toLocaleString()}
                    </p>
                  </div>

                  {/* Metric 3: CTR (%) */}
                  <div className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl min-w-[90px] text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                      CTR
                    </div>
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      %{ctrFormatted}
                    </p>
                  </div>

                  {/* Performance Tag */}
                  <div className="hidden xl:flex flex-col items-center justify-center min-w-[80px]">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                      isHighPerformance
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : isMediumPerformance
                        ? 'bg-slate-100 text-slate-700 border border-slate-200'
                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                    }`}>
                      {isHighPerformance ? 'Yüksek' : isMediumPerformance ? 'Normal' : 'Düşük'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredBanners.length === 0 && (
            <div className="p-8 text-center text-slate-500 bg-slate-50 border border-slate-200 rounded-2xl text-xs">
              Aranan kriterlere uygun sponsor reklam bulunamadı.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
