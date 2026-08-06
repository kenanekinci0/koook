import { supabase } from './supabaseClient';
import { Banner, SlotConfig, SocialLink, SidebarPage } from '../types';

/* ---------------------------------------------------------------------- */
/* Supabase satırları (snake_case) <-> Uygulama tipleri (camelCase)        */
/* ---------------------------------------------------------------------- */

function bannerFromRow(row: any): Banner {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle ?? undefined,
    tier: row.tier,
    position: row.position,
    type: row.type,
    imageUrl: row.image_url ?? undefined,
    targetUrl: row.target_url,
    bgColor: row.bg_color,
    textColor: row.text_color,
    buttonText: row.button_text,
    buttonBg: row.button_bg,
    buttonTextColor: row.button_text_color,
    badgeText: row.badge_text ?? undefined,
    badgeBg: row.badge_bg ?? undefined,
    customHtml: row.custom_html ?? undefined,
    active: row.active,
    impressions: row.impressions,
    clicks: row.clicks,
    animation: row.animation ?? 'none',
    createdAt: row.created_at,
    advertiserName: row.advertiser_name,
    verified: row.verified ?? false,
    category: row.category ?? undefined,
  };
}

function bannerToRow(b: Partial<Banner>) {
  const row: Record<string, unknown> = {};
  if (b.title !== undefined) row.title = b.title;
  if (b.subtitle !== undefined) row.subtitle = b.subtitle;
  if (b.tier !== undefined) row.tier = b.tier;
  if (b.position !== undefined) row.position = b.position;
  if (b.type !== undefined) row.type = b.type;
  if (b.imageUrl !== undefined) row.image_url = b.imageUrl;
  if (b.targetUrl !== undefined) row.target_url = b.targetUrl;
  if (b.bgColor !== undefined) row.bg_color = b.bgColor;
  if (b.textColor !== undefined) row.text_color = b.textColor;
  if (b.buttonText !== undefined) row.button_text = b.buttonText;
  if (b.buttonBg !== undefined) row.button_bg = b.buttonBg;
  if (b.buttonTextColor !== undefined) row.button_text_color = b.buttonTextColor;
  if (b.badgeText !== undefined) row.badge_text = b.badgeText;
  if (b.badgeBg !== undefined) row.badge_bg = b.badgeBg;
  if (b.customHtml !== undefined) row.custom_html = b.customHtml;
  if (b.active !== undefined) row.active = b.active;
  if (b.animation !== undefined) row.animation = b.animation;
  if (b.advertiserName !== undefined) row.advertiser_name = b.advertiserName;
  if (b.verified !== undefined) row.verified = b.verified;
  if (b.category !== undefined) row.category = b.category;
  return row;
}

function configFromRow(row: any): SlotConfig {
  return {
    headerEnabled: row.header_enabled,
    leftEnabled: row.left_enabled,
    rightEnabled: row.right_enabled,
    topLeaderboardEnabled: row.top_leaderboard_enabled,
    mainGridEnabled: row.main_grid_enabled,
    mobileBottomStickyEnabled: row.mobile_bottom_sticky_enabled,
    footerEnabled: row.footer_enabled,
    socialBarEnabled: row.social_bar_enabled,
    officialChannelsEnabled: row.official_channels_enabled,
    themePaletteId: row.theme_palette_id ?? undefined,
    logoUrl: row.logo_url ?? undefined,
    logoText: row.logo_text ?? undefined,
    logoType: row.logo_type ?? 'text',
    leftWidth: row.left_width,
    rightWidth: row.right_width,
    autoRotate: row.auto_rotate,
    rotationIntervalSec: row.rotation_interval_sec,
    showAdLabels: row.show_ad_labels,
    mobileAppEnabled: row.mobile_app_enabled ?? false,
    mobileAppTitle: row.mobile_app_title ?? undefined,
    mobileAppBadgeText: row.mobile_app_badge_text ?? undefined,
    mobileAppUrl: row.mobile_app_url ?? undefined,
    mobileAppButtonText: row.mobile_app_button_text ?? undefined,
  };
}

function configToRow(c: SlotConfig) {
  return {
    header_enabled: c.headerEnabled,
    left_enabled: c.leftEnabled,
    right_enabled: c.rightEnabled,
    top_leaderboard_enabled: c.topLeaderboardEnabled,
    main_grid_enabled: c.mainGridEnabled,
    mobile_bottom_sticky_enabled: c.mobileBottomStickyEnabled,
    footer_enabled: c.footerEnabled,
    social_bar_enabled: c.socialBarEnabled,
    official_channels_enabled: c.officialChannelsEnabled,
    theme_palette_id: c.themePaletteId,
    logo_url: c.logoUrl,
    logo_text: c.logoText,
    logo_type: c.logoType,
    left_width: c.leftWidth,
    right_width: c.rightWidth,
    auto_rotate: c.autoRotate,
    rotation_interval_sec: c.rotationIntervalSec,
    show_ad_labels: c.showAdLabels,
    mobile_app_enabled: c.mobileAppEnabled,
    mobile_app_title: c.mobileAppTitle,
    mobile_app_badge_text: c.mobileAppBadgeText,
    mobile_app_url: c.mobileAppUrl,
    mobile_app_button_text: c.mobileAppButtonText,
  };
}

function socialFromRow(row: any): SocialLink {
  return {
    id: row.id,
    platform: row.platform,
    title: row.title,
    url: row.url,
    active: row.active,
    color: row.color ?? undefined,
    badgeText: row.badge_text ?? undefined,
    followerCount: row.follower_count ?? undefined,
    description: row.description ?? undefined,
    updatedAt: row.updated_at ?? undefined,
  };
}

function socialToRow(s: Partial<SocialLink>) {
  const row: Record<string, unknown> = {};
  if (s.platform !== undefined) row.platform = s.platform;
  if (s.title !== undefined) row.title = s.title;
  if (s.url !== undefined) row.url = s.url;
  if (s.active !== undefined) row.active = s.active;
  if (s.color !== undefined) row.color = s.color;
  if (s.badgeText !== undefined) row.badge_text = s.badgeText;
  if (s.followerCount !== undefined) row.follower_count = s.followerCount;
  if (s.description !== undefined) row.description = s.description;
  row.updated_at = new Date().toISOString();
  return row;
}

function pageFromRow(row: any): SidebarPage {
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    url: row.url,
    active: row.active,
    iconName: row.icon_name ?? undefined,
    createdAt: row.created_at ?? undefined,
  };
}

function pageToRow(p: Partial<SidebarPage>) {
  const row: Record<string, unknown> = {};
  if (p.category !== undefined) row.category = p.category;
  if (p.title !== undefined) row.title = p.title;
  if (p.url !== undefined) row.url = p.url;
  if (p.active !== undefined) row.active = p.active;
  if (p.iconName !== undefined) row.icon_name = p.iconName;
  return row;
}

/* ---------------------------------------------------------------------- */
/* Toplu ilk yükleme                                                       */
/* ---------------------------------------------------------------------- */

export async function fetchAllData() {
  const [bannersRes, configRes, socialRes, pagesRes] = await Promise.all([
    supabase.from('banners').select('*').order('created_at', { ascending: false }),
    supabase.from('slot_config').select('*').eq('id', 1).maybeSingle(),
    supabase.from('social_links').select('*'),
    supabase.from('sidebar_pages').select('*').order('created_at', { ascending: true }),
  ]);

  if (bannersRes.error) throw bannersRes.error;
  if (configRes.error) throw configRes.error;
  if (socialRes.error) throw socialRes.error;
  if (pagesRes.error) throw pagesRes.error;

  return {
    banners: (bannersRes.data ?? []).map(bannerFromRow),
    slotConfig: configRes.data ? configFromRow(configRes.data) : null,
    socialLinks: (socialRes.data ?? []).map(socialFromRow),
    sidebarPages: (pagesRes.data ?? []).map(pageFromRow),
  };
}

/* ---------------------------------------------------------------------- */
/* Banners                                                                 */
/* ---------------------------------------------------------------------- */

export async function insertBanner(b: Omit<Banner, 'id' | 'createdAt' | 'impressions' | 'clicks'>) {
  const { data, error } = await supabase
    .from('banners')
    .insert(bannerToRow(b))
    .select()
    .single();
  if (error) throw error;
  return bannerFromRow(data);
}

export async function updateBannerRow(id: string, fields: Partial<Banner>) {
  const { error } = await supabase.from('banners').update(bannerToRow(fields)).eq('id', id);
  if (error) throw error;
}

export async function deleteBannerRow(id: string) {
  const { error } = await supabase.from('banners').delete().eq('id', id);
  if (error) throw error;
}

export async function incrementBannerStat(bannerId: string, stat: 'impression' | 'click') {
  const { error } = await supabase.rpc('increment_banner_stat', { banner_id: bannerId, stat });
  if (error) console.error('increment_banner_stat hata:', error);
}

/* ---------------------------------------------------------------------- */
/* Slot config                                                             */
/* ---------------------------------------------------------------------- */

export async function saveSlotConfig(c: SlotConfig) {
  const { error } = await supabase.from('slot_config').update(configToRow(c)).eq('id', 1);
  if (error) throw error;
}

/* ---------------------------------------------------------------------- */
/* Social links                                                            */
/* ---------------------------------------------------------------------- */

export async function insertSocialLink(s: Omit<SocialLink, 'id'>) {
  const { data, error } = await supabase.from('social_links').insert(socialToRow(s)).select().single();
  if (error) throw error;
  return socialFromRow(data);
}

export async function updateSocialLinkRow(id: string, fields: Partial<SocialLink>) {
  const { error } = await supabase.from('social_links').update(socialToRow(fields)).eq('id', id);
  if (error) throw error;
}

export async function deleteSocialLinkRow(id: string) {
  const { error } = await supabase.from('social_links').delete().eq('id', id);
  if (error) throw error;
}

/* ---------------------------------------------------------------------- */
/* Sidebar pages                                                           */
/* ---------------------------------------------------------------------- */

export async function insertSidebarPageRow(p: Omit<SidebarPage, 'id'>) {
  const { data, error } = await supabase.from('sidebar_pages').insert(pageToRow(p)).select().single();
  if (error) throw error;
  return pageFromRow(data);
}

export async function updateSidebarPageRow(id: string, fields: Partial<SidebarPage>) {
  const { error } = await supabase.from('sidebar_pages').update(pageToRow(fields)).eq('id', id);
  if (error) throw error;
}

export async function deleteSidebarPageRow(id: string) {
  const { error } = await supabase.from('sidebar_pages').delete().eq('id', id);
  if (error) throw error;
}
