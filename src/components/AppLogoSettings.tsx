import React, { useState } from 'react';
import { SlotConfig } from '../types';
import { Logo } from './Logo';
import { 
  Upload, 
  Type, 
  Sparkles, 
  RotateCcw, 
  Check, 
  Trash2,
  Info,
  Image as ImageIcon
} from 'lucide-react';

interface AppLogoSettingsProps {
  config: SlotConfig;
  onUpdateConfig: (newConfig: SlotConfig) => void;
}

export const AppLogoSettings: React.FC<AppLogoSettingsProps> = ({
  config,
  onUpdateConfig,
}) => {
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);

  const currentText = config.logoText ?? 'ODEX';
  const currentUrl = config.logoUrl || '';
  const currentType = config.logoType || (currentUrl ? 'image' : 'svg');

  const triggerSuccess = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // Handle PNG / Image File upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onUpdateConfig({
          ...config,
          logoUrl: dataUrl,
          logoType: 'image',
        });
        triggerSuccess();
      }
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  // Remove uploaded PNG
  const handleRemoveImage = () => {
    onUpdateConfig({
      ...config,
      logoUrl: '',
      logoType: 'svg',
    });
    triggerSuccess();
  };

  // Reset all to default
  const handleResetToDefault = () => {
    onUpdateConfig({
      ...config,
      logoType: 'svg',
      logoText: 'ODEX',
      logoUrl: '',
    });
    triggerSuccess();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
      {/* HEADER */}
      <div className="pb-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-sky-600" />
            <span>Uygulama Logosu & Marka Ayarları</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Sitenizde gösterilecek PNG logo görselini yükleyin veya marka metnini düzenleyin.
          </p>
        </div>

        {saveSuccess && (
          <div className="px-3.5 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-bold flex items-center gap-1.5 animate-fade-in">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Ayarlar Kaydedildi!</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. PNG LOGO UPLOAD BOX */}
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-sky-600" />
              <span>1. PNG Logo Yükle (Görsel)</span>
            </label>
            {currentUrl && (
              <button
                type="button"
                onClick={handleRemoveImage}
                className="text-[11px] font-bold text-red-600 hover:text-red-700 flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>Görseli Kaldır</span>
              </button>
            )}
          </div>

          {/* DRAG & DROP / FILE INPUT ZONE */}
          <div className="border-2 border-dashed border-slate-300 hover:border-sky-500 rounded-xl p-5 bg-white text-center transition-all flex flex-col items-center justify-center gap-2">
            {currentUrl ? (
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-700 max-h-24 flex items-center justify-center">
                <img
                  src={currentUrl}
                  alt="Yüklenen Logo"
                  className="max-h-16 w-auto object-contain"
                />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center">
                <Upload className="w-6 h-6" />
              </div>
            )}

            <div>
              <label className="cursor-pointer px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-all shadow-xs active:scale-95">
                <Upload className="w-4 h-4" />
                <span>{uploading ? 'Yükleniyor...' : (currentUrl ? 'Yeni PNG Yükle' : 'Bilgisayardan PNG Seç')}</span>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/webp, image/svg+xml"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Şeffaf arka planlı PNG veya SVG tavsiye edilir.
            </p>
          </div>

          {/* URL INPUT OPTION */}
          <div className="space-y-1.5 pt-1">
            <span className="text-[11px] font-bold text-slate-600 block">Veya Doğrudan Görsel Linki (URL):</span>
            <input
              type="url"
              value={currentUrl}
              onChange={(e) => {
                const val = e.target.value;
                onUpdateConfig({
                  ...config,
                  logoUrl: val,
                  logoType: val ? 'image' : 'svg',
                });
              }}
              placeholder="https://site.com/logo.png"
              className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-sky-600 transition-all placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* 2. MARKA METNİ (TEXT) INPUT BOX */}
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-900 flex items-center gap-2">
              <Type className="w-4 h-4 text-sky-600" />
              <span>2. Marka Adı / Logo Metni</span>
            </label>

            <div className="space-y-2">
              <input
                type="text"
                value={currentText}
                onChange={(e) => {
                  onUpdateConfig({ ...config, logoText: e.target.value });
                }}
                placeholder="ODEX"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-black text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/10 transition-all tracking-wider"
              />
              <p className="text-[11px] text-slate-500">
                Logonuzun sağında yerleşir (sadece tablet ve PC cihazlarında gösterilir).
              </p>
            </div>
          </div>

          {/* SUMMARY STATUS */}
          <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs space-y-1">
            <div className="flex items-center justify-between text-slate-600">
              <span>Görsel Yüklendi mi:</span>
              <strong className={currentUrl ? 'text-emerald-600' : 'text-slate-400'}>
                {currentUrl ? 'Evet (PNG Görseli Aktif)' : 'Hayır (Varsayılan Logo/Metin)'}
              </strong>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Aktif Marka Yazısı:</span>
              <strong className="text-slate-900 font-bold">{currentText || 'ODEX'}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* LIVE PREVIEW BOX */}
      <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-slate-300 flex items-center gap-2">
            <Info className="w-4 h-4 text-sky-400" />
            <span>Canlı Header Logo Önizlemesi</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* DARK HEADER PREVIEW */}
          <div className="p-4 bg-[#111723] rounded-xl border border-slate-800 flex flex-col items-center justify-center min-h-[80px] gap-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Koyu Zemin (Sitedeki Görünüm)</span>
            <div className="p-2 flex items-center justify-center">
              <Logo
                height={42}
                logoUrl={currentUrl}
                logoText={currentText}
                logoType={currentType}
                showTextOnMobile={true}
              />
            </div>
          </div>

          {/* LIGHT HEADER PREVIEW */}
          <div className="p-4 bg-slate-100 rounded-xl border border-slate-300 flex flex-col items-center justify-center min-h-[80px] gap-1.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Açık Zemin</span>
            <div className="p-2 rounded-lg bg-slate-900 flex items-center justify-center shadow-xs">
              <Logo
                height={42}
                logoUrl={currentUrl}
                logoText={currentText}
                logoType={currentType}
                showTextOnMobile={true}
              />
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER ACTIONS */}
      <div className="pt-2 flex items-center justify-between border-t border-slate-100">
        <button
          type="button"
          onClick={handleResetToDefault}
          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Varsayılana Sıfırla (ODEX)</span>
        </button>

        <button
          type="button"
          onClick={() => triggerSuccess()}
          className="px-5 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md active:scale-95"
        >
          <Check className="w-4 h-4" />
          <span>Değişiklikleri Kaydet</span>
        </button>
      </div>
    </div>
  );
};
