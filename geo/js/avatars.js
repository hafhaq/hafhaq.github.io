// 5 distinct high-contrast map pin colors and 8 explorer SVG emblems

export const PLAYER_COLORS = [
  { id: 0, name: 'Signal Red', hex: '#E63946', bg: '#320F14', ink: '#F6F0E3', light: '#FBBCC2' },
  { id: 1, name: 'Ocean Blue', hex: '#2563EB', bg: '#0D214A', ink: '#F6F0E3', light: '#BFDBFE' },
  { id: 2, name: 'Compass Gold', hex: '#EAB308', bg: '#332604', ink: '#141B1F', light: '#FEF08A' },
  { id: 3, name: 'Atlas Emerald', hex: '#10B981', bg: '#092B20', ink: '#F6F0E3', light: '#A7F3D0' },
  { id: 4, name: 'Sunset Orange', hex: '#F97316', bg: '#361905', ink: '#F6F0E3', light: '#FED7AA' }
];

export const AVATARS = [
  {
    id: 0,
    name: 'Compass Rose',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="22" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.6"/>
      <polygon points="32,12 37,27 52,32 37,37 32,52 27,37 12,32 27,27" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <polygon points="32,15 36,32 32,29 28,32" fill="currentColor"/>
      <circle cx="32" cy="32" r="3" fill="currentColor"/>
    </svg>`
  },
  {
    id: 1,
    name: 'Hot Air Balloon',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 8C20 8 13 17 13 27C13 36 22 43 26 47H38C42 43 51 36 51 27C51 17 44 8 32 8Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 8C26 16 25 32 28 47M32 8C38 16 39 32 36 47" stroke="currentColor" stroke-width="2"/>
      <path d="M27 47L28 51M37 47L36 51" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="26" y="51" width="12" height="6" rx="1.5" fill="currentColor" fill-opacity="0.35" stroke="currentColor" stroke-width="2.2"/>
    </svg>`
  },
  {
    id: 2,
    name: 'Sailboat',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 10V42" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M32 12L49 38H32V12Z" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M29 18L16 38H29V18Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M12 43H52L46 52H18L12 43Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M10 56C16 53 22 57 28 55C34 53 40 57 46 55C50 54 52 55 54 56" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 3,
    name: 'Alpine Peak',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 50L25 18L36 36L43 26L56 50H8Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M20 27L25 29L30 26" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M25 18L30 26L25 29L20 27L25 18Z" fill="currentColor" fill-opacity="0.45"/>
      <circle cx="48" cy="15" r="4" fill="currentColor"/>
    </svg>`
  },
  {
    id: 4,
    name: 'Binoculars',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 14H26L29 36H13L18 14Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M38 14H46L51 36H35L38 14Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="21" cy="43" r="9" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.6"/>
      <circle cx="43" cy="43" r="9" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.6"/>
      <path d="M27 26H37M29 40H35" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="21" cy="43" r="3.5" fill="currentColor"/>
      <circle cx="43" cy="43" r="3.5" fill="currentColor"/>
    </svg>`
  },
  {
    id: 5,
    name: 'Vintage Camera',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 22C10 19.5 12 18 14.5 18H21L24 13H40L43 18H49.5C52 18 54 19.5 54 22V46C54 48.5 52 50 49.5 50H14.5C12 50 10 48.5 10 46V22Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="32" cy="34" r="10" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6"/>
      <circle cx="32" cy="34" r="4.5" fill="currentColor"/>
      <circle cx="46" cy="24" r="2" fill="currentColor"/>
    </svg>`
  },
  {
    id: 6,
    name: 'Biplane',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 22H52M16 32H48" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M22 22V32M42 22V32" stroke="currentColor" stroke-width="2.2"/>
      <path d="M27 16H37L39 43L32 50L25 43L27 16Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M22 48H42" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="32" cy="14" r="2.6" fill="currentColor"/>
    </svg>`
  },
  {
    id: 7,
    name: 'Lighthouse',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 53L27 25H37L40 53H24Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="26" y="16" width="12" height="9" fill="currentColor" fill-opacity="0.32" stroke="currentColor" stroke-width="2.3"/>
      <path d="M24 16L32 9L40 16H24Z" fill="currentColor"/>
      <path d="M26 35H38M25 44H39" stroke="currentColor" stroke-width="2.2"/>
      <path d="M10 18L20 20M10 23L20 21M54 18L44 20M54 23L44 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M16 53H48" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  }
];

export function getAvatar(avatarId) {
  return AVATARS[((avatarId ?? 0) % AVATARS.length + AVATARS.length) % AVATARS.length];
}

export function getPlayerColor(colorId) {
  return PLAYER_COLORS[((colorId ?? 0) % PLAYER_COLORS.length + PLAYER_COLORS.length) % PLAYER_COLORS.length];
}

export function renderAvatarBadge(player, size = 'md') {
  const av = getAvatar(player.avatarId);
  const col = getPlayerColor(player.colorId);
  return `<span class="avatar-badge avatar-${size}" style="--p-color:${col.hex};--p-bg:${col.bg};--p-light:${col.light};" aria-hidden="true">${av.svg}</span>`;
}
