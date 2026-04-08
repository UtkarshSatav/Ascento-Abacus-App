// ─── App-wide Design Tokens ───────────────────────────────────────────────────

export const COLORS = {
  primary: '#258cf4',
  primaryLight: '#d0e8fd',
  primaryDark: '#1a6fc2',
  accentOrange: '#ff9f43',
  accentOrangeLight: '#fff0e0',
  accentAmber: '#f59e0b',
  green: '#22c55e',
  greenLight: '#dcfce7',
  purple: '#9333ea',
  purpleLight: '#f3e8ff',
  backgroundLight: '#f5f7f8',
  backgroundDark: '#101922',
  white: '#ffffff',
  cardBg: '#ffffff',
  textDark: '#0f172a',
  textMid: '#475569',
  textLight: '#94a3b8',
  borderLight: '#e2e8f0',
  borderMid: '#cbd5e1',
  slate800: '#1e293b',
  slate900: '#0f172a',
  whatsapp: '#25D366',
  whatsappText: '#128C7E',
};

export const FONTS = {
  light: 'System',
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
  extraBold: 'System',
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const SHADOWS = {
  card: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  elevated: {
    shadowColor: '#258cf4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 6,
  },
  nav: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 10,
  },
};
