import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { AppState, Location, Notification, AppSettings } from '../../types';

const initialState: AppState = {
  isOnline: false,
  currentLocation: null,
  notifications: [],
  settings: {
    notifications: {
      pushEnabled: true,
      soundEnabled: true,
      vibrationEnabled: true,
      quietHours: {
        enabled: false,
        startTime: '22:00',
        endTime: '08:00',
      },
    },
    location: {
      accuracyLevel: 'high',
      backgroundLocation: true,
    },
    app: {
      language: 'en',
      theme: 'light',
    },
  },
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },
    
    setCurrentLocation: (state, action: PayloadAction<Location | null>) => {
      state.currentLocation = action.payload;
    },
    
    addNotification: (state, action: PayloadAction<Notification>) => {
      state.notifications.unshift(action.payload); // Add to beginning
    },
    
    markNotificationAsRead: (state, action: PayloadAction<string>) => {
      const notificationId = action.payload;
      const notification = state.notifications.find(n => n.id === notificationId);
      if (notification) {
        notification.isRead = true;
      }
    },
    
    markAllNotificationsAsRead: (state) => {
      state.notifications.forEach(notification => {
        notification.isRead = true;
      });
    },
    
    removeNotification: (state, action: PayloadAction<string>) => {
      const notificationId = action.payload;
      state.notifications = state.notifications.filter(n => n.id !== notificationId);
    },
    
    clearAllNotifications: (state) => {
      state.notifications = [];
    },
    
    setNotifications: (state, action: PayloadAction<Notification[]>) => {
      state.notifications = action.payload;
    },
    
    updateSettings: (state, action: PayloadAction<Partial<AppSettings>>) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    
    updateNotificationSettings: (state, action: PayloadAction<Partial<AppSettings['notifications']>>) => {
      state.settings.notifications = { ...state.settings.notifications, ...action.payload };
    },
    
    updateLocationSettings: (state, action: PayloadAction<Partial<AppSettings['location']>>) => {
      state.settings.location = { ...state.settings.location, ...action.payload };
    },
    
    updateAppSettings: (state, action: PayloadAction<Partial<AppSettings['app']>>) => {
      state.settings.app = { ...state.settings.app, ...action.payload };
    },
    
    setTheme: (state, action: PayloadAction<'light' | 'dark' | 'auto'>) => {
      state.settings.app.theme = action.payload;
    },
    
    setLanguage: (state, action: PayloadAction<string>) => {
      state.settings.app.language = action.payload;
    },
    
    togglePushNotifications: (state) => {
      state.settings.notifications.pushEnabled = !state.settings.notifications.pushEnabled;
    },
    
    toggleSoundNotifications: (state) => {
      state.settings.notifications.soundEnabled = !state.settings.notifications.soundEnabled;
    },
    
    toggleVibrationNotifications: (state) => {
      state.settings.notifications.vibrationEnabled = !state.settings.notifications.vibrationEnabled;
    },
    
    toggleQuietHours: (state) => {
      state.settings.notifications.quietHours.enabled = !state.settings.notifications.quietHours.enabled;
    },
    
    setQuietHours: (state, action: PayloadAction<{ startTime: string; endTime: string }>) => {
      state.settings.notifications.quietHours.startTime = action.payload.startTime;
      state.settings.notifications.quietHours.endTime = action.payload.endTime;
    },
    
    setLocationAccuracy: (state, action: PayloadAction<'high' | 'medium' | 'low'>) => {
      state.settings.location.accuracyLevel = action.payload;
    },
    
    toggleBackgroundLocation: (state) => {
      state.settings.location.backgroundLocation = !state.settings.location.backgroundLocation;
    },
    
    resetSettings: (state) => {
      state.settings = initialState.settings;
    },
  },
});

export const {
  setOnlineStatus,
  setCurrentLocation,
  addNotification,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  removeNotification,
  clearAllNotifications,
  setNotifications,
  updateSettings,
  updateNotificationSettings,
  updateLocationSettings,
  updateAppSettings,
  setTheme,
  setLanguage,
  togglePushNotifications,
  toggleSoundNotifications,
  toggleVibrationNotifications,
  toggleQuietHours,
  setQuietHours,
  setLocationAccuracy,
  toggleBackgroundLocation,
  resetSettings,
} = appSlice.actions;

export default appSlice.reducer;