import { COLORS, FONTS, FONT_SIZES, SPACING, BORDER_RADIUS, BUTTON_HEIGHTS, ICON_SIZES } from '../constants';

// Theme Configuration - Updated for InstaEcommerce Design System
export const theme = {
  colors: COLORS,
  fonts: FONTS,
  fontSizes: FONT_SIZES,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  buttonHeights: BUTTON_HEIGHTS,
  iconSizes: ICON_SIZES,
  
  // Gradients
  gradients: {
    primary: {
      colors: [COLORS.primary, COLORS.primaryDark],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
    secondary: {
      colors: [COLORS.secondary, COLORS.secondaryDark],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
    accent: {
      colors: [COLORS.accent, COLORS.accentDark],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 0 },
    },
    card: {
      colors: [COLORS.background.paper, COLORS.background.level1],
      start: { x: 0, y: 0 },
      end: { x: 0, y: 1 },
    },
    // Legacy gradients for backward compatibility
    legacy: {
      colors: [COLORS.PRIMARY_GRADIENT_START, COLORS.PRIMARY_GRADIENT_END],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  
  // Shadows
  shadows: {
    light: {
      shadowColor: COLORS.shadow.light,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 1,
      shadowRadius: 4,
      elevation: 2,
    },
    medium: {
      shadowColor: COLORS.shadow.medium,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 8,
      elevation: 4,
    },
    heavy: {
      shadowColor: COLORS.shadow.heavy,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 1,
      shadowRadius: 16,
      elevation: 8,
    },
    // Legacy shadows for backward compatibility
    small: {
      shadowColor: COLORS.SHADOW_LIGHT,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    large: {
      shadowColor: COLORS.SHADOW_DARK,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
  },
  
  // Button Variants
  buttonVariants: {
    primary: {
      backgroundColor: COLORS.primary,
      borderColor: COLORS.primary,
      textColor: COLORS.text.inverse,
    },
    secondary: {
      backgroundColor: COLORS.secondary,
      borderColor: COLORS.secondary,
      textColor: COLORS.text.inverse,
    },
    accent: {
      backgroundColor: COLORS.accent,
      borderColor: COLORS.accent,
      textColor: COLORS.text.inverse,
    },
    outline: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.primary,
      textColor: COLORS.primary,
    },
    ghost: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.background.paper,
      textColor: COLORS.primary,
    },
    success: {
      backgroundColor: COLORS.success,
      borderColor: COLORS.success,
      textColor: COLORS.text.inverse,
    },
    warning: {
      backgroundColor: COLORS.warning,
      borderColor: COLORS.warning,
      textColor: COLORS.text.inverse,
    },
    error: {
      backgroundColor: COLORS.error,
      borderColor: COLORS.error,
      textColor: COLORS.text.inverse,
    },
    // Legacy button variants for backward compatibility
    legacy: {
      primary: {
        backgroundColor: COLORS.ACCENT_MINT,
        borderColor: COLORS.ACCENT_MINT,
        textColor: COLORS.WHITE,
      },
      secondary: {
        backgroundColor: COLORS.CARD_WHITE,
        borderColor: COLORS.ACCENT_MINT,
        textColor: COLORS.LOGO_GREEN,
      },
      outline: {
        backgroundColor: COLORS.TRANSPARENT,
        borderColor: COLORS.ACCENT_MINT,
        textColor: COLORS.ACCENT_MINT,
      },
      ghost: {
        backgroundColor: COLORS.TRANSPARENT,
        borderColor: COLORS.TRANSPARENT,
        textColor: COLORS.LOGO_GREEN,
      },
    },
  },
  
  // Input Variants
  inputVariants: {
    default: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.gray[300],
      textColor: COLORS.text.primary,
      placeholderColor: COLORS.text.hint,
    },
    focused: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.primary,
      textColor: COLORS.text.primary,
      placeholderColor: COLORS.text.hint,
    },
    error: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.error,
      textColor: COLORS.text.primary,
      placeholderColor: COLORS.text.hint,
    },
    // Legacy input variants for backward compatibility
    legacy: {
      default: {
        backgroundColor: COLORS.CARD_WHITE,
        borderColor: COLORS.CARD_SHADOW,
        textColor: COLORS.TEXT_PRIMARY,
        placeholderColor: COLORS.TEXT_GRAY,
      },
      focused: {
        backgroundColor: COLORS.CARD_WHITE,
        borderColor: COLORS.ACCENT_MINT,
        textColor: COLORS.TEXT_PRIMARY,
        placeholderColor: COLORS.TEXT_GRAY,
      },
      error: {
        backgroundColor: COLORS.CARD_WHITE,
        borderColor: COLORS.ERROR,
        textColor: COLORS.TEXT_PRIMARY,
        placeholderColor: COLORS.TEXT_GRAY,
      },
    },
  },
  
  // Card Variants
  cardVariants: {
    default: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.gray[200],
      shadowColor: COLORS.shadow.light,
    },
    elevated: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.background.paper,
      shadowColor: COLORS.shadow.medium,
    },
    gradient: {
      backgroundColor: COLORS.background.paper,
      borderColor: COLORS.background.paper,
      shadowColor: COLORS.shadow.light,
    },
    // Legacy card variants for backward compatibility
    legacy: {
      default: {
        backgroundColor: COLORS.CARD_WHITE,
        borderColor: COLORS.CARD_SHADOW,
        shadowColor: COLORS.SHADOW_LIGHT,
      },
      elevated: {
        backgroundColor: COLORS.CARD_WHITE,
        borderColor: COLORS.TRANSPARENT,
        shadowColor: COLORS.SHADOW_MEDIUM,
      },
      gradient: {
        backgroundColor: COLORS.TRANSPARENT,
        borderColor: COLORS.TRANSPARENT,
        shadowColor: COLORS.SHADOW_LIGHT,
      },
    },
  },
  
  // Status Colors
  statusColors: {
    online: COLORS.success,
    offline: COLORS.gray[500],
    busy: COLORS.warning,
    unavailable: COLORS.error,
  },
  
  // Order Status Colors
  orderStatusColors: {
    available: COLORS.ORDER_AVAILABLE,
    accepted: COLORS.ORDER_ACCEPTED,
    in_progress: COLORS.ORDER_IN_PROGRESS,
    completed: COLORS.ORDER_COMPLETED,
    cancelled: COLORS.ORDER_CANCELLED,
  },
};

export type Theme = typeof theme;
export default theme;