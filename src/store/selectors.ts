import { RootState } from './index';

// Auth selectors
export const selectAuth = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) => state.auth?.isAuthenticated || false;
export const selectUser = (state: RootState) => state.auth?.user || null;
export const selectAuthLoading = (state: RootState) => state.auth?.isLoading || false;
export const selectAuthError = (state: RootState) => state.auth?.error || null;
export const selectRegistrationStep = (state: RootState) => state.auth?.registrationStep || 0;

// Order selectors
export const selectOrders = (state: RootState) => state.orders;
export const selectAvailableOrders = (state: RootState) => state.orders?.availableOrders || [];
export const selectActiveOrders = (state: RootState) => state.orders?.activeOrders || [];
export const selectOrderHistory = (state: RootState) => state.orders?.orderHistory || [];
export const selectCurrentOrder = (state: RootState) => state.orders?.currentOrder || null;
export const selectOrdersLoading = (state: RootState) => state.orders?.isLoading || false;
export const selectOrdersError = (state: RootState) => state.orders?.error || null;

// Earnings selectors
export const selectEarnings = (state: RootState) => state.earnings;
export const selectEarningsSummary = (state: RootState) => state.earnings?.summary || null;
export const selectDailyEarnings = (state: RootState) => state.earnings?.dailyEarnings || [];
export const selectPayouts = (state: RootState) => state.earnings?.payouts || [];
export const selectEarningsLoading = (state: RootState) => state.earnings?.isLoading || false;
export const selectEarningsError = (state: RootState) => state.earnings?.error || null;

// App selectors
export const selectApp = (state: RootState) => state.app;
export const selectIsOnline = (state: RootState) => state.app?.isOnline || false;
export const selectCurrentLocation = (state: RootState) => state.app?.currentLocation || null;
export const selectNotifications = (state: RootState) => state.app?.notifications || [];
export const selectAppSettings = (state: RootState) => state.app?.settings;
export const selectUnreadNotificationCount = (state: RootState) => 
  state.app?.notifications?.filter(n => !n.isRead).length || 0;

// Theme selector
export const selectTheme = (state: RootState) => state.app?.settings?.app?.theme || 'light';
export const selectLanguage = (state: RootState) => state.app?.settings?.app?.language || 'en';