// Shared NEXUS nature palette constants & tokens
// Reference: https://colorhunt.co/palette/f6e2e9fefaf3b8cfb384a282
export const P = {
  // Official Palette
  softPink: '#F6E2E9',
  warmCream: '#FEFAF3',
  sage: '#B8CFB3',
  olive: '#84A282',

  // Derived Light Palette
  cream: '#FEFAF3',
  creamSurface: '#FFFFFF',
  oliveDark: '#6a8a68',
  oliveLight: '#9dbf9b',
  sageLight: '#dbe8d8',
  sageDark: '#9cb597',
  pinkDeep: '#e4b8c6',
  pinkSubtle: 'rgba(246, 226, 233, 0.65)',

  // Light Mode Typography & Borders
  textPrimary: '#1E2E1F',
  textSecondary: '#3D5240',
  textMuted: '#6A806C',
  borderLight: 'rgba(132, 162, 130, 0.35)',
  borderLightSubtle: 'rgba(184, 207, 179, 0.45)',

  // Derived Dark Theme (Forest & Charcoal Green)
  darkBg: '#17231D',
  darkSidebar: '#1E3026',
  darkCard: '#263A2E',
  darkElevated: '#304638',
  darkCardHover: '#2E4537',
  darkBorder: 'rgba(184, 207, 179, 0.22)',
  darkBorderStrong: 'rgba(132, 162, 130, 0.45)',

  // Dark Mode Typography
  darkTextPrimary: '#FEFAF3',
  darkTextSecondary: '#B8CFB3',
  darkTextMuted: '#8FA68B',

  // Dark Mode Selected Nav (Subtle Dark Pink/Blush surface inspired by #F6E2E9)
  darkNavActiveBg: 'rgba(246, 226, 233, 0.16)',
  darkNavActiveBorder: 'rgba(246, 226, 233, 0.35)',
  darkNavActiveText: '#FEFAF3',
  darkNavActiveGlow: '0 4px 16px rgba(246, 226, 233, 0.12)',

  // Light Mode Selected Nav (Soft Pink #F6E2E9)
  lightNavActiveBg: '#F6E2E9',
  lightNavActiveBorder: 'rgba(192, 104, 123, 0.45)',
  lightNavActiveText: '#1E2E1F',
  lightNavActiveGlow: '0 4px 16px rgba(246, 226, 233, 0.60)',

  // Shared Functional Colors (Adapted to harmonize with palette)
  amber: '#C4974E',
  amberDark: '#9E7432',
  rose: '#C0687B',
  roseDark: '#A04D60',
};

// Panel / Card Surface Generator
export const panel = (isLight = true) => ({
  background: isLight ? 'rgba(255, 255, 255, 0.92)' : P.darkCard,
  border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
  boxShadow: isLight ? '0 4px 20px rgba(45, 58, 46, 0.06)' : '0 6px 24px rgba(0, 0, 0, 0.35)',
  borderRadius: '20px',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
});

// Elevated Card / Sub-Panel
export const subPanel = (isLight = true) => ({
  background: isLight ? 'rgba(184, 207, 179, 0.16)' : P.darkElevated,
  border: isLight ? '1px solid rgba(132, 162, 130, 0.30)' : `1px solid ${P.darkBorder}`,
  borderRadius: '14px',
  transition: 'background-color 0.3s ease, border-color 0.3s ease',
});

// Primary Text Header
export const headerStyle = (isLight = true) => ({
  color: isLight ? P.textPrimary : P.darkTextPrimary,
});

// Standard Text
export const textStyle = (isLight = true) => ({
  color: isLight ? P.textSecondary : P.darkTextSecondary,
});

// Muted Text
export const mutedStyle = (isLight = true) => ({
  color: isLight ? P.textMuted : P.darkTextMuted,
});

// Primary Accent
export const accentStyle = (isLight = true) => ({
  color: isLight ? P.olive : P.sage,
});

// Primary Button (Muted Olive Green in both Light and Dark Mode)
export const btnPrimary = (isLight = true) => ({
  background: isLight
    ? `linear-gradient(135deg, ${P.olive}, ${P.oliveDark})`
    : `linear-gradient(135deg, ${P.olive}, ${P.oliveLight})`,
  color: '#FFFFFF',
  boxShadow: isLight
    ? '0 4px 16px rgba(132, 162, 130, 0.30)'
    : '0 4px 16px rgba(132, 162, 130, 0.35)',
  border: isLight ? '1px solid rgba(106, 138, 104, 0.4)' : '1px solid rgba(157, 191, 155, 0.3)',
  borderRadius: '14px',
  fontWeight: '700',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
});

// Secondary Button (Sage Green accent)
export const btnSecondary = (isLight = true) => ({
  background: isLight ? 'rgba(184, 207, 179, 0.28)' : P.darkElevated,
  color: isLight ? P.textPrimary : P.darkTextPrimary,
  border: isLight ? '1px solid rgba(132, 162, 130, 0.40)' : `1px solid ${P.darkBorder}`,
  borderRadius: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
});

// Form Input Field
export const inputStyle = (isLight = true) => ({
  background: isLight ? '#FFFFFF' : P.darkSidebar,
  color: isLight ? P.textPrimary : P.darkTextPrimary,
  border: isLight ? '1px solid #C8DBC5' : `1px solid ${P.darkBorderStrong}`,
  borderRadius: '12px',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
});

// Modal Overlay Backdrop
export const modalOverlay = (isLight = true) => ({
  background: isLight ? 'rgba(30, 46, 31, 0.35)' : 'rgba(16, 25, 20, 0.70)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
});

// Badges & Pills
export const badge = (variant = 'success', isLight = true) => {
  const variants = {
    success: {
      bg: isLight ? 'rgba(132, 162, 130, 0.20)' : 'rgba(132, 162, 130, 0.25)',
      color: isLight ? P.oliveDark : P.sage,
      border: isLight ? 'rgba(132, 162, 130, 0.40)' : 'rgba(184, 207, 179, 0.35)',
    },
    danger: {
      bg: isLight ? 'rgba(246, 226, 233, 0.70)' : 'rgba(192, 104, 123, 0.22)',
      color: isLight ? P.roseDark : '#F6A5B5',
      border: isLight ? 'rgba(192, 104, 123, 0.40)' : 'rgba(192, 104, 123, 0.45)',
    },
    info: {
      bg: isLight ? 'rgba(184, 207, 179, 0.25)' : 'rgba(184, 207, 179, 0.18)',
      color: isLight ? P.olive : P.sage,
      border: isLight ? 'rgba(132, 162, 130, 0.35)' : 'rgba(184, 207, 179, 0.30)',
    },
    warning: {
      bg: isLight ? 'rgba(196, 151, 78, 0.16)' : 'rgba(196, 151, 78, 0.22)',
      color: isLight ? P.amberDark : '#E2B772',
      border: isLight ? 'rgba(196, 151, 78, 0.35)' : 'rgba(196, 151, 78, 0.40)',
    },
    pink: {
      bg: isLight ? 'rgba(246, 226, 233, 0.75)' : 'rgba(246, 226, 233, 0.18)',
      color: isLight ? '#7A4858' : P.softPink,
      border: isLight ? 'rgba(192, 104, 123, 0.40)' : 'rgba(246, 226, 233, 0.35)',
    },
  };
  const v = variants[variant] || variants.info;
  return {
    background: v.bg,
    color: v.color,
    border: `1px solid ${v.border}`,
    borderRadius: '8px',
  };
};
