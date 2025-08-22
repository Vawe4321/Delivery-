// App Constants
export const APP_NAME = 'DeliveryPartner';
export const APP_VERSION = '1.0.0';

// API Configuration
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://api.deliverypartner.com';

export const API_ENDPOINTS = {
  // Authentication
  SEND_OTP: '/auth/send-otp',
  VERIFY_OTP: '/auth/verify-otp',
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',
  
  // User Profile
  GET_PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/profile',
  UPLOAD_PROFILE_PHOTO: '/user/profile/photo',
  
  // Vehicle Management
  GET_VEHICLES: '/user/vehicles',
  ADD_VEHICLE: '/user/vehicles',
  UPDATE_VEHICLE: '/user/vehicles',
  DELETE_VEHICLE: '/user/vehicles',
  
  // Document Management
  GET_DOCUMENTS: '/user/documents',
  UPLOAD_DOCUMENT: '/user/documents/upload',
  GET_DOCUMENT_STATUS: '/user/documents/status',
  
  // Bank Account
  GET_BANK_ACCOUNTS: '/user/bank-accounts',
  ADD_BANK_ACCOUNT: '/user/bank-accounts',
  UPDATE_BANK_ACCOUNT: '/user/bank-accounts',
  DELETE_BANK_ACCOUNT: '/user/bank-accounts',
  VERIFY_BANK_ACCOUNT: '/user/bank-accounts/verify',
  
  // Orders
  GET_AVAILABLE_ORDERS: '/orders/available',
  GET_ORDER_DETAILS: '/orders',
  ACCEPT_ORDER: '/orders/accept',
  REJECT_ORDER: '/orders/reject',
  UPDATE_ORDER_STATUS: '/orders/status',
  GET_ACTIVE_ORDERS: '/orders/active',
  GET_ORDER_HISTORY: '/orders/history',
  
  // Earnings
  GET_EARNINGS_SUMMARY: '/earnings/summary',
  GET_DAILY_EARNINGS: '/earnings/daily',
  GET_WEEKLY_EARNINGS: '/earnings/weekly',
  GET_MONTHLY_EARNINGS: '/earnings/monthly',
  GET_PAYOUT_HISTORY: '/earnings/payouts',
  REQUEST_PAYOUT: '/earnings/payout/request',
  
  // Performance
  GET_PERFORMANCE: '/performance',
  GET_RATINGS: '/performance/ratings',
  GET_BADGES: '/performance/badges',
  
  // Location
  UPDATE_LOCATION: '/location/update',
  GET_DELIVERY_ZONES: '/location/zones',
  
  // Communication
  SEND_MESSAGE: '/communication/message',
  GET_CHAT_HISTORY: '/communication/chat',
  
  // Support
  CREATE_SUPPORT_TICKET: '/support/ticket',
  GET_SUPPORT_TICKETS: '/support/tickets',
  GET_FAQ: '/support/faq',
  
  // Notifications
  GET_NOTIFICATIONS: '/notifications',
  MARK_NOTIFICATION_READ: '/notifications/read',
  UPDATE_NOTIFICATION_SETTINGS: '/notifications/settings',
};

// InstaEcommerce Design System Colors
export const COLORS = {
  // Primary Colors
  primary: '#699f38',
  primaryDark: '#245e34',
  primaryLight: '#e8f5d8',
  
  // Secondary Colors
  secondary: '#13766f',
  secondaryDark: '#042f34',
  secondaryLight: '#d4f1ef',
  
  // Accent Colors
  accent: '#dd5e25',
  accentLight: '#ff8a65',
  accentDark: '#bf360c',
  
  // Status Colors
  success: '#4CAF50',
  successLight: '#A5D6A7',
  successDark: '#2E7D32',
  warning: '#FFC107',
  warningLight: '#FFE082',
  warningDark: '#F57F17',
  error: '#F44336',
  errorLight: '#EF5350',
  errorDark: '#C62828',
  info: '#2196F3',
  infoLight: '#64B5F6',
  infoDark: '#1565C0',
  
  // Gray Scale
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },
  
  // Text Colors
  text: {
    primary: '#212121',
    secondary: '#757575',
    disabled: '#BDBDBD',
    hint: '#9E9E9E',
    inverse: '#FFFFFF',
    link: '#1976D2',
  },
  
  // Background Colors
  background: {
    default: '#FFFFFF',
    paper: '#FFFFFF',
    level1: '#F5F5F5',
    level2: '#EEEEEE',
    level3: '#E0E0E0',
  },
  
  // Shadow Colors
  shadow: {
    light: 'rgba(0, 0, 0, 0.08)',
    medium: 'rgba(0, 0, 0, 0.12)',
    heavy: 'rgba(0, 0, 0, 0.16)',
  },
  
  // Legacy Colors (for backward compatibility)
  PRIMARY_GRADIENT_START: '#C2FFD8',
  PRIMARY_GRADIENT_END: '#465EFB',
  ACCENT_MINT: '#66E7A9',
  LOGO_GREEN: '#187551',
  LOGO_DARK_ACCENT: '#225F47',
  LOGO_GOLD: '#F2C94C',
  CARD_WHITE: '#FFFFFF',
  CARD_SHADOW: '#DDDDDD',
  TEXT_GRAY: '#A2A9B1',
  TEXT_PRIMARY: '#225F47',
  TEXT_SECONDARY: '#187551',
  TEXT_ON_PRIMARY: '#FFFFFF',
  TEXT_ON_ACCENT: '#FFFFFF',
  TEXT_DISABLED: '#A2A9B1',
  SUCCESS: '#187551',
  SUCCESS_LIGHT: '#C2FFD8',
  WARNING: '#F2C94C',
  WARNING_LIGHT: '#FFF8E1',
  ERROR: '#FF5252',
  ERROR_LIGHT: '#FFEBEE',
  INFO: '#465EFB',
  INFO_LIGHT: '#E8EAFF',
  BACKGROUND: '#F8FFFE',
  BACKGROUND_GRADIENT: 'linear-gradient(135deg, #C2FFD8 0%, #465EFB 100%)',
  SURFACE: '#FFFFFF',
  CARD: '#FFFFFF',
  ORDER_AVAILABLE: '#465EFB',
  ORDER_ACCEPTED: '#66E7A9',
  ORDER_IN_PROGRESS: '#F2C94C',
  ORDER_COMPLETED: '#187551',
  ORDER_CANCELLED: '#FF5252',
  EARNINGS_POSITIVE: '#187551',
  EARNINGS_NEGATIVE: '#FF5252',
  EARNINGS_NEUTRAL: '#A2A9B1',
  WHITE: '#FFFFFF',
  BLACK: '#000000',
  SECONDARY_TEXT: '#5F5F5F',
  SWIGGY_ORANGE: '#FF6600',
  TRANSPARENT: 'transparent',
  SHADOW_LIGHT: 'rgba(221, 221, 221, 0.3)',
  SHADOW_MEDIUM: 'rgba(221, 221, 221, 0.5)',
  SHADOW_DARK: 'rgba(34, 95, 71, 0.1)',
  OVERLAY_LIGHT: 'rgba(255, 255, 255, 0.9)',
  OVERLAY_DARK: 'rgba(34, 95, 71, 0.8)',
};

// Typography - Updated to use Roboto/Google Sans
export const FONTS = {
  REGULAR: 'Roboto-Regular',
  MEDIUM: 'Roboto-Medium',
  BOLD: 'Roboto-Bold',
  LIGHT: 'Roboto-Light',
};

// Updated Font Sizes to match InstaEcommerce Design System
export const FONT_SIZES = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  title: 28,
  heading: 32,
  // Legacy sizes for backward compatibility
  EXTRA_SMALL: 10,
  SMALL: 12,
  MEDIUM: 14,
  LARGE: 16,
  EXTRA_LARGE: 18,
  TITLE: 20,
  HEADING: 24,
  DISPLAY: 32,
};

export const TYPOGRAPHY = {
  H1: {
    fontSize: FONT_SIZES.heading,
    fontFamily: FONTS.BOLD,
    lineHeight: 40,
  },
  H2: {
    fontSize: FONT_SIZES.xxxl,
    fontFamily: FONTS.BOLD,
    lineHeight: 32,
  },
  H3: {
    fontSize: FONT_SIZES.xxl,
    fontFamily: FONTS.MEDIUM,
    lineHeight: 28,
  },
  BODY_LARGE: {
    fontSize: FONT_SIZES.xl,
    fontFamily: FONTS.REGULAR,
    lineHeight: 26,
  },
  BODY_MEDIUM: {
    fontSize: FONT_SIZES.lg,
    fontFamily: FONTS.REGULAR,
    lineHeight: 24,
  },
  BODY_SMALL: {
    fontSize: FONT_SIZES.md,
    fontFamily: FONTS.REGULAR,
    lineHeight: 20,
  },
  CAPTION: {
    fontSize: FONT_SIZES.sm,
    fontFamily: FONTS.REGULAR,
    lineHeight: 16,
  },
};

// Updated Spacing to match InstaEcommerce Design System
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  // Legacy spacing for backward compatibility
  EXTRA_SMALL: 4,
  SMALL: 8,
  MEDIUM: 16,
  LARGE: 24,
  EXTRA_LARGE: 32,
  HUGE: 48,
};

// Updated Border Radius to match InstaEcommerce Design System
export const BORDER_RADIUS = {
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  round: 50,
  // Legacy border radius for backward compatibility
  SMALL: 4,
  MEDIUM: 8,
  LARGE: 12,
  EXTRA_LARGE: 16,
  ROUND: 50,
};

// Button Heights for consistent touch targets
export const BUTTON_HEIGHTS = {
  small: 32,
  medium: 44,
  large: 56,
};

// Icon Sizes for consistent iconography
export const ICON_SIZES = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  xxl: 32,
};

// Screen Dimensions
export const SCREEN_DIMENSIONS = {
  SMALL_SCREEN_WIDTH: 320,
  MEDIUM_SCREEN_WIDTH: 375,
  LARGE_SCREEN_WIDTH: 414,
};

// Order Status Constants
export const ORDER_STATUS = {
  AVAILABLE: 'available',
  ACCEPTED: 'accepted',
  HEADING_TO_PICKUP: 'heading_to_pickup',
  ARRIVED_AT_PICKUP: 'arrived_at_pickup',
  PICKED_UP: 'picked_up',
  IN_TRANSIT: 'in_transit',
  ARRIVED_AT_DELIVERY: 'arrived_at_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

// Document Types
export const DOCUMENT_TYPES = {
  AADHAR: 'aadhar',
  PAN: 'pan',
  DRIVING_LICENSE: 'driving_license',
  VEHICLE_REGISTRATION: 'vehicle_registration',
  VEHICLE_INSURANCE: 'vehicle_insurance',
  BANK_PASSBOOK: 'bank_passbook',
} as const;

// Vehicle Types
export const VEHICLE_TYPES = {
  BIKE: 'bike',
  SCOOTER: 'scooter',
  BICYCLE: 'bicycle',
  CAR: 'car',
} as const;

// Payment Methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  ONLINE: 'online',
  CARD: 'card',
} as const;

// Notification Types
export const NOTIFICATION_TYPES = {
  ORDER: 'order',
  EARNINGS: 'earnings',
  SYSTEM: 'system',
  PERFORMANCE: 'performance',
} as const;

// Time Constants
export const TIME_CONSTANTS = {
  OTP_RESEND_TIMEOUT: 60, // seconds
  ORDER_AUTO_REFRESH: 30, // seconds
  LOCATION_UPDATE_INTERVAL: 10, // seconds
  SESSION_TIMEOUT: 30 * 60, // 30 minutes in seconds
};

// Validation Constants
export const VALIDATION = {
  PHONE_NUMBER_LENGTH: 10,
  OTP_LENGTH: 6,
  MIN_PASSWORD_LENGTH: 8,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  SUPPORTED_IMAGE_FORMATS: ['jpg', 'jpeg', 'png'],
  SUPPORTED_DOCUMENT_FORMATS: ['jpg', 'jpeg', 'png', 'pdf'],
};

// Map Constants
export const MAP_CONSTANTS = {
  DEFAULT_LATITUDE: 28.6139, // Delhi
  DEFAULT_LONGITUDE: 77.2090,
  DEFAULT_ZOOM: 15,
  LOCATION_ACCURACY: 100, // meters
  MAX_DISTANCE_FOR_ORDERS: 10, // kilometers
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_TOKEN: 'user_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  APP_SETTINGS: 'app_settings',
  LAST_LOCATION: 'last_location',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  BIOMETRIC_ENABLED: 'biometric_enabled',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection error. Please check your internet connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_CREDENTIALS: 'Invalid credentials. Please check your login details.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  LOCATION_PERMISSION_DENIED: 'Location permission is required for this app to work properly.',
  CAMERA_PERMISSION_DENIED: 'Camera permission is required to take photos.',
  STORAGE_PERMISSION_DENIED: 'Storage permission is required to save files.',
  INVALID_PHONE_NUMBER: 'Please enter a valid phone number.',
  INVALID_OTP: 'Please enter a valid OTP.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  REQUIRED_FIELD: 'This field is required.',
  FILE_TOO_LARGE: 'File size is too large. Maximum size allowed is 5MB.',
  UNSUPPORTED_FILE_FORMAT: 'Unsupported file format.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  OTP_SENT: 'OTP sent successfully to your phone number.',
  PROFILE_UPDATED: 'Profile updated successfully.',
  DOCUMENT_UPLOADED: 'Document uploaded successfully.',
  ORDER_ACCEPTED: 'Order accepted successfully.',
  ORDER_COMPLETED: 'Order completed successfully.',
  PAYOUT_REQUESTED: 'Payout requested successfully.',
  SETTINGS_SAVED: 'Settings saved successfully.',
};

// Feature Flags
export const FEATURE_FLAGS = {
  BIOMETRIC_LOGIN: true,
  DARK_MODE: true,
  OFFLINE_MODE: true,
  VOICE_NAVIGATION: true,
  GAMIFICATION: true,
  MULTI_LANGUAGE: true,
  PUSH_NOTIFICATIONS: true,
  IN_APP_CHAT: true,
};

// App Configuration
export const APP_CONFIG = {
  MIN_APP_VERSION: '1.0.0',
  FORCE_UPDATE_VERSION: '1.0.0',
  MAINTENANCE_MODE: false,
  DEBUG_MODE: __DEV__,
  ANALYTICS_ENABLED: !__DEV__,
  CRASH_REPORTING_ENABLED: !__DEV__,
};

// Rating Constants
export const RATING_CONSTANTS = {
  MIN_RATING: 1,
  MAX_RATING: 5,
  DEFAULT_RATING: 5,
  MIN_RATING_FOR_ORDERS: 3.0,
};

// Earnings Constants
export const EARNINGS_CONSTANTS = {
  BASE_DELIVERY_FEE: 20, // INR
  PER_KM_RATE: 5, // INR per km
  PEAK_HOUR_MULTIPLIER: 1.5,
  WEATHER_BONUS: 10, // INR
  MIN_PAYOUT_AMOUNT: 100, // INR
  PAYOUT_PROCESSING_DAYS: 2,
};

// Performance Thresholds
export const PERFORMANCE_THRESHOLDS = {
  EXCELLENT_RATING: 4.8,
  GOOD_RATING: 4.5,
  AVERAGE_RATING: 4.0,
  MIN_COMPLETION_RATE: 90, // percentage
  MIN_ON_TIME_RATE: 85, // percentage
};