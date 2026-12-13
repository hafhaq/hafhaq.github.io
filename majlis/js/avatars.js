// 8 bespoke Islamic-heritage SVG emblems and 8 jewel-toned player palettes

export const PLAYER_COLORS = [
  { id: 0, name: 'Antique Gold', hex: '#D9A441', bg: '#2C2109', ink: '#1B1610', light: '#F6E3B4' },
  { id: 1, name: 'Jewel Turquoise', hex: '#1D8A7D', bg: '#092B27', ink: '#F7F0E2', light: '#B4ECE4' },
  { id: 2, name: 'Terracotta', hex: '#C84B31', bg: '#30120B', ink: '#F7F0E2', light: '#F7C9BE' },
  { id: 3, name: 'Andalusian Cobalt', hex: '#2B6CB0', bg: '#0B1F36', ink: '#F7F0E2', light: '#C4DEFA' },
  { id: 4, name: 'Saffron Amber', hex: '#D97706', bg: '#2E1A04', ink: '#1B1610', light: '#FDE0B6' },
  { id: 5, name: 'Damask Crimson', hex: '#B8324F', bg: '#2E0B14', ink: '#F7F0E2', light: '#F8C4CF' },
  { id: 6, name: 'Olive Emerald', hex: '#2E8B57', bg: '#0A2918', ink: '#F7F0E2', light: '#BCEBD0' },
  { id: 7, name: 'Copper Bronze', hex: '#B4693E', bg: '#2B170C', ink: '#F7F0E2', light: '#F3D2BE' }
];

export const AVATARS = [
  {
    id: 0,
    name: 'Golden Lantern',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M32 6V12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="5" r="2.5" fill="currentColor"/>
      <path d="M22 15C22 12.5 26.5 11 32 11C37.5 11 42 12.5 42 15L45 22H19L22 15Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M19 22L16 44L24 52H40L48 44L45 22H19Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M32 27C28.5 31 27 34.5 27 38C27 40.8 29.2 43 32 43C34.8 43 37 40.8 37 38C37 34.5 35.5 31 32 27Z" fill="currentColor"/>
      <path d="M24 52L27 57H37L40 52" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 1,
    name: 'Brass Astrolabe',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="10" r="4" stroke="currentColor" stroke-width="2.5"/>
      <path d="M28 14H36L38 18H26L28 14Z" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="2"/>
      <circle cx="32" cy="36" r="19" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.8"/>
      <circle cx="32" cy="36" r="13" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3"/>
      <path d="M18 47L46 25" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="36" r="3.5" fill="currentColor"/>
      <path d="M26 28L32 22L38 28" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 2,
    name: 'Crescent Compass',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="22" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.5"/>
      <path d="M35 18C27.5 18 22 23.8 22 31.5C22 39.2 27.5 45 35 45C38.6 45 41.8 43.6 44 41.2C38.4 41.6 33.4 37.3 33.4 31.5C33.4 25.7 38.4 21.4 44 21.8C41.8 19.4 38.6 18 35 18Z" fill="currentColor"/>
      <path d="M43 26L44.6 30L49 30.3L45.6 33L46.7 37.2L43 34.8L39.3 37.2L40.4 33L37 30.3L41.4 30L43 26Z" fill="currentColor"/>
    </svg>`
  },
  {
    id: 3,
    name: 'Arabian Steed',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 54L21 36L16 28L23 15L28 10L33 14L44 16L50 24L45 30L37 29L35 36L43 44V54H18Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="39" cy="21" r="2.2" fill="currentColor"/>
      <path d="M23 15C19 20 18 26 20 32" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M15 54H48" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 4,
    name: 'Quill & Scroll',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 14H44V46C44 49.3 41.3 52 38 52H14C10.7 52 8 49.3 8 46V20C8 16.7 10.7 14 14 14Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.5"/>
      <path d="M16 24H34M16 32H30M16 40H26" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M54 10C44 14 37 24 34 38L44 34C50 28 54 19 54 10Z" fill="currentColor" fill-opacity="0.3" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M34 38L29 47L37 42" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 5,
    name: 'Desert Falcon',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 20L28 28L32 14L36 28L54 20L42 38L48 50L32 43L16 50L22 38L10 20Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="32" cy="28" r="3" fill="currentColor"/>
      <path d="M29 36L32 40L35 36" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 6,
    name: 'Pomegranate',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M25 14L28 9L32 13L36 9L39 14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 16C20 16 13 24.5 13 35.5C13 46.5 21 54 32 54C43 54 51 46.5 51 35.5C51 24.5 44 16 32 16Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2.6"/>
      <circle cx="26" cy="34" r="3" fill="currentColor"/>
      <circle cx="36" cy="31" r="2.6" fill="currentColor"/>
      <circle cx="32" cy="42" r="3.2" fill="currentColor"/>
      <circle cx="24" cy="42" r="2.2" fill="currentColor"/>
      <circle cx="40" cy="40" r="2.4" fill="currentColor"/>
    </svg>`
  },
  {
    id: 7,
    name: 'Olive & Arch',
    svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 53V31C14 19 22 11 32 9C42 11 50 19 50 31V53H14Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M32 48V24" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M32 39C25 38 22 33 22 29C27 29 31 33 32 39Z" fill="currentColor"/>
      <path d="M32 33C39 32 42 27 42 23C37 23 33 27 32 33Z" fill="currentColor"/>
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
