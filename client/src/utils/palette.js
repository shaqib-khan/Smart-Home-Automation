// Shared NEXUS — Apple Design System Palette & Tokens
// Inspired by apple.com & Apple Human Interface Guidelines (Light: #F5F5F7 / #FFFFFF / #0071E3, Dark: #000000 / #1D1D1F / #0A84FF)
export const P = {
  // Apple Core Palette
  softPink: '#E8F2FF',        // Apple Soft Blue Tint
  warmCream: '#F5F5F7',       // Apple Light Gray Canvas
  sage: '#34C759',            // Apple System Green
  olive: '#0071E3',           // Apple Primary Blue

  // Derived Light Palette
  cream: '#F5F5F7',
  creamSurface: '#FFFFFF',
  oliveDark: '#005BB5',       // Deep Apple Blue
  oliveLight: '#0A84FF',      // Apple Bright Blue
  sageLight: '#E8F5EC',       // Soft Apple Green Tint
  sageDark: '#248A3D',        // Apple Accessible Green
  pinkDeep: '#D0E4FF',
  pinkSubtle: 'rgba(0, 113, 227, 0.08)',

  // Light Mode Typography & Borders (Apple Space Black & Slate)
  textPrimary: '#1D1D1F',
  textSecondary: '#424245',
  textMuted: '#6E6E73',
  borderLight: 'rgba(0, 113, 227, 0.25)',
  borderLightSubtle: 'rgba(0, 0, 0, 0.08)',

  // Derived Dark Theme (Apple Pro OLED Black & Dark Gray)
  darkBg: '#000000',
  darkSidebar: '#161617',
  darkCard: '#1D1D1F',
  darkElevated: '#2C2C2E',
  darkCardHover: '#3A3A3C',
  darkBorder: 'rgba(255, 255, 255, 0.10)',
  darkBorderStrong: 'rgba(10, 132, 255, 0.45)',

  // Dark Mode Typography
  darkTextPrimary: '#F5F5F7',
  darkTextSecondary: '#D2D2D7',
  darkTextMuted: '#86868B',

  // Dark Mode Selected Nav (Apple Blue Translucent)
  darkNavActiveBg: 'rgba(10, 132, 255, 0.18)',
  darkNavActiveBorder: 'rgba(10, 132, 255, 0.35)',
  darkNavActiveText: '#FFFFFF',
  darkNavActiveGlow: '0 2px 12px rgba(10, 132, 255, 0.15)',

  // Light Mode Selected Nav (Apple Soft Blue Pill)
  lightNavActiveBg: 'rgba(0, 113, 227, 0.10)',
  lightNavActiveBorder: 'rgba(0, 113, 227, 0.25)',
  lightNavActiveText: '#0071E3',
  lightNavActiveGlow: '0 2px 8px rgba(0, 113, 227, 0.08)',

  // Shared Apple System Functional Colors
  amber: '#FF9500',
  amberDark: '#C93400',
  rose: '#FF3B30',
  roseDark: '#D70015',
};

// Apple Bento Panel / Card Surface Generator
export const panel = (isLight = true) => ({
  background: isLight ? '#FFFFFF' : P.darkCard,
  border: isLight ? `1px solid ${P.borderLightSubtle}` : `1px solid ${P.darkBorder}`,
  boxShadow: isLight ? '0 4px 24px rgba(0, 0, 0, 0.04)' : '0 8px 32px rgba(0, 0, 0, 0.45)',
  borderRadius: '20px',
  transition: 'transform 0.25s cubic-bezier(0.25, 0.1, 0.25, 1), box-shadow 0.25s ease, border-color 0.25s ease',
});

// Elevated Sub-Panel (Apple Light Gray / Dark Elevated)
export const subPanel = (isLight = true) => ({
  background: isLight ? '#F5F5F7' : P.darkElevated,
  border: isLight ? '1px solid rgba(0, 0, 0, 0.06)' : `1px solid ${P.darkBorder}`,
  borderRadius: '14px',
  transition: 'background-color 0.25s ease, border-color 0.25s ease',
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

// Primary Accent (Apple Blue)
export const accentStyle = (isLight = true) => ({
  color: isLight ? P.olive : P.oliveLight,
});

// Primary Button (Apple.com Pill CTA)
export const btnPrimary = (isLight = true) => ({
  background: isLight ? P.olive : P.oliveLight,
  color: '#FFFFFF',
  boxShadow: isLight
    ? '0 2px 12px rgba(0, 113, 227, 0.25)'
    : '0 2px 14px rgba(10, 132, 255, 0.30)',
  border: 'none',
  borderRadius: '980px',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1)',
});

// Secondary Button (Apple Pill Outline / Neutral)
export const btnSecondary = (isLight = true) => ({
  background: isLight ? '#F5F5F7' : P.darkElevated,
  color: isLight ? P.textPrimary : P.darkTextPrimary,
  border: isLight ? '1px solid rgba(0, 0, 0, 0.10)' : `1px solid ${P.darkBorder}`,
  borderRadius: '980px',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'all 0.2s cubic-bezier(0.25, 0.1, 0.25, 1)',
});

// Form Input Field (Apple Rounded Input)
export const inputStyle = (isLight = true) => ({
  background: isLight ? '#FFFFFF' : P.darkSidebar,
  color: isLight ? P.textPrimary : P.darkTextPrimary,
  border: isLight ? '1px solid #D2D2D7' : `1px solid rgba(255, 255, 255, 0.16)`,
  borderRadius: '12px',
  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
});

// Modal Overlay Backdrop (Apple Frosted Glass)
export const modalOverlay = (isLight = true) => ({
  background: isLight ? 'rgba(0, 0, 0, 0.32)' : 'rgba(0, 0, 0, 0.65)',
  backdropFilter: 'blur(16px) saturate(180%)',
  WebkitBackdropFilter: 'blur(16px) saturate(180%)',
});

// Badges & Pills
export const badge = (variant = 'success', isLight = true) => {
  const variants = {
    success: {
      bg: isLight ? 'rgba(52, 199, 89, 0.12)' : 'rgba(52, 199, 89, 0.20)',
      color: isLight ? P.sageDark : '#30D158',
      border: isLight ? 'rgba(52, 199, 89, 0.28)' : 'rgba(48, 209, 88, 0.35)',
    },
    danger: {
      bg: isLight ? 'rgba(255, 59, 48, 0.10)' : 'rgba(255, 69, 58, 0.20)',
      color: isLight ? P.roseDark : '#FF453A',
      border: isLight ? 'rgba(255, 59, 48, 0.25)' : 'rgba(255, 69, 58, 0.35)',
    },
    info: {
      bg: isLight ? 'rgba(0, 113, 227, 0.08)' : 'rgba(10, 132, 255, 0.18)',
      color: isLight ? P.olive : P.oliveLight,
      border: isLight ? 'rgba(0, 113, 227, 0.20)' : 'rgba(10, 132, 255, 0.32)',
    },
    warning: {
      bg: isLight ? 'rgba(255, 149, 0, 0.12)' : 'rgba(255, 159, 10, 0.20)',
      color: isLight ? P.amberDark : '#FF9F0A',
      border: isLight ? 'rgba(255, 149, 0, 0.28)' : 'rgba(255, 159, 10, 0.35)',
    },
    pink: {
      bg: isLight ? 'rgba(0, 113, 227, 0.08)' : 'rgba(10, 132, 255, 0.18)',
      color: isLight ? P.olive : P.oliveLight,
      border: isLight ? 'rgba(0, 113, 227, 0.20)' : 'rgba(10, 132, 255, 0.32)',
    },
  };
  const v = variants[variant] || variants.info;
  return {
    background: v.bg,
    color: v.color,
    border: `1px solid ${v.border}`,
    borderRadius: '980px',
  };
};
