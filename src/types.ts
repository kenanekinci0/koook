export type SponsorTier = 'ana' | 'vip' | 'guvenilir';

export type BannerPosition = 
  | 'auto'
  | 'left_skyscraper'
  | 'right_skyscraper'
  | 'top_leaderboard'
  | 'main_grid'
  | 'bottom_mobile_sticky';

export function getEffectivePosition(banner: { position?: BannerPosition; tier: SponsorTier }): BannerPosition {
  if (!banner.position || banner.position === 'auto') {
    switch (banner.tier) {
      case 'ana':
        return 'top_leaderboard';
      case 'vip':
        return 'right_skyscraper';
      case 'guvenilir':
      default:
        return 'main_grid';
    }
  }
  return banner.position;
}

export type BannerType = 'custom_builder' | 'image' | 'html';

export type BannerAnimation = 'none' | 'pulse' | 'glow' | 'bounce' | 'shine';

export const getAnimationClass = (animation?: BannerAnimation): string => {
  switch (animation) {
    case 'pulse':
      return 'saas-anim-pulse sponsor-card-hover';
    case 'bounce':
      return 'saas-anim-float sponsor-card-hover';
    case 'glow':
      return 'saas-anim-glow sponsor-card-hover';
    case 'shine':
      return 'saas-anim-shine sponsor-card-hover';
    default:
      return 'sponsor-card-hover';
  }
};

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  tier: SponsorTier;
  position: BannerPosition;
  type: BannerType;
  imageUrl?: string;
  targetUrl: string;
  bgColor: string;
  textColor: string;
  buttonText: string;
  buttonBg: string;
  buttonTextColor: string;
  badgeText?: string;
  badgeBg?: string;
  customHtml?: string;
  active: boolean;
  impressions: number;
  clicks: number;
  animation?: BannerAnimation;
  createdAt: string;
  advertiserName: string;
  verified?: boolean;
  category?: string;
}

export interface ThemePalette {
  id: string;
  name: string;
  isDefault?: boolean;
  mainBg: string;
  cardBg: string;
  secondaryBg: string;
  accentColor: string;
  borderColor: string;
  textColor: string;
  subtextColor: string;
  hoverBg: string;
  activeBg: string;
}

export interface SlotConfig {
  headerEnabled?: boolean;
  leftEnabled: boolean;
  rightEnabled: boolean;
  topLeaderboardEnabled: boolean;
  mainGridEnabled?: boolean;
  mobileBottomStickyEnabled: boolean;
  footerEnabled?: boolean;
  socialBarEnabled?: boolean;
  officialChannelsEnabled?: boolean; // Sol menü Resmi Kanallarımız gizleme/gösterme butonu
  themePaletteId?: string;
  logoUrl?: string;
  logoText?: string;
  logoType?: 'svg' | 'image' | 'text';
  leftWidth: number; // in pixels, e.g. 180, 220, 260
  rightWidth: number; // in pixels, e.g. 180, 220, 260
  autoRotate: boolean;
  rotationIntervalSec: number;
  showAdLabels: boolean;
  // Sol menü Mobil Uygulama Ayarları
  mobileAppEnabled?: boolean;
  mobileAppTitle?: string;
  mobileAppBadgeText?: string;
  mobileAppUrl?: string;
  mobileAppButtonText?: string;
}

export interface SidebarPage {
  id: string;
  category: string; // Menü Kategorisi (e.g. "HIZLI ERİŞİM", "BİLGİ & DESTEK", "ÖZEL SAYFALAR")
  title: string;    // Sayfa Adı
  url: string;      // Sayfaya Ait Bağlantı
  active: boolean;
  iconName?: string;
  createdAt?: string;
}

export type ViewMode = 'showcase' | 'admin' | 'analytics';
export type DevicePreview = 'desktop' | 'tablet' | 'mobile';

export type SocialPlatform = 'telegram' | 'youtube' | 'instagram' | 'twitter' | 'discord' | 'whatsapp' | 'other';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  title: string;
  url: string;
  active: boolean;
  color?: string;
  badgeText?: string;
  followerCount?: string;
  description?: string;
  updatedAt?: string;
}
