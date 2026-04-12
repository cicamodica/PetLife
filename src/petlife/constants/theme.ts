import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  
  orangeMedium: '#ff6900', //primary
  pinkMedium: '#fb64b7', //secondary
  blueMedium: '#51a2ff', //accent
  blueDark: '#155dfc', //info

  greenMedium:'#0d9488', //clinicalHistory
  purpleMedium: '#9333ea', //petDiary

  // gradient colors
  orangeTransparent: '#ff8a04d0',
  pinkTransparent: '#fb64b7d8',
  blueTransparent: '#51a2ffd7',
  transparentWhiteBg: '#ffffff2d',
  transparentWhiteBorder: '#ffffff3f',

  white: '#FFFFFF',
  black: '#000000',

  border: '#E5E7EB',
  borderStrong: '#D1D5DB',

  default: '#ff6900',
  defaultSoft: '#ffaa6d',
  success: '#16A34A',
  successSoft: '#9ddbb5',
  warning: '#f1b307',
  warningSoft: '#f7d885',
  danger: '#DC2626',
  dangerSoft: '#fd9d9d',
  info: '#2563EB',
  infoSoft:'#8aafff',

  textMuted: '#6B7280',
  textLight: '#9CA3AF',

  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Spacing = { //Espaçamento
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const Radius = { //border radius
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
};

export const Typography = { //tipografia
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
};

export const IconSize = { //tamanho do ícone
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
};

export const Shadows = { //sombras
  sm: {
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
};