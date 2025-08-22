import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL, API_ENDPOINTS } from '../constants';
import type { RootState } from './index';
import type {
  User,
  Order,
  Earnings,
  EarningsSummary,
  Payout,
  Performance,
  Vehicle,
  Document,
  BankAccount,
  ApiResponse,
  PaginatedResponse,
  Notification,
} from '../types';

// Base query with authentication
const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    headers.set('content-type', 'application/json');
    return headers;
  },
});

// API slice
export const api = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: [
    'User',
    'Order',
    'Earnings',
    'Performance',
    'Vehicle',
    'Document',
    'BankAccount',
    'Notification',
  ],
  endpoints: (builder) => ({
    // Authentication endpoints
    sendOTP: builder.mutation<
      ApiResponse<{ success: boolean }>,
      { phoneNumber: string }
    >({
      query: (data) => ({
        url: API_ENDPOINTS.SEND_OTP,
        method: 'POST',
        body: data,
      }),
    }),

    verifyOTP: builder.mutation<
      ApiResponse<{ token: string; refreshToken: string; user: User }>,
      { phoneNumber: string; otp: string }
    >({
      query: (data) => ({
        url: API_ENDPOINTS.VERIFY_OTP,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),

    login: builder.mutation<
      ApiResponse<{ token: string; refreshToken: string; user: User }>,
      { email: string; password: string }
    >({
      query: (data) => ({
        url: API_ENDPOINTS.LOGIN,
        method: 'POST',
        body: data,
      }),
    }),
    
    register: builder.mutation<
      ApiResponse<{ user: User }>,
      FormData
    >({
      query: (data) => ({
        url: API_ENDPOINTS.REGISTER,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),

    // User profile endpoints
    getProfile: builder.query<ApiResponse<User>, void>({
      query: () => API_ENDPOINTS.GET_PROFILE,
      providesTags: ['User'],
    }),

    updateProfile: builder.mutation<
      ApiResponse<User>,
      Partial<User>
    >({
      query: (data) => ({
        url: API_ENDPOINTS.UPDATE_PROFILE,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),

    // Vehicle endpoints
    getVehicles: builder.query<ApiResponse<Vehicle[]>, void>({
      query: () => API_ENDPOINTS.GET_VEHICLES,
      providesTags: ['Vehicle'],
    }),

    addVehicle: builder.mutation<
      ApiResponse<Vehicle>,
      FormData
    >({
      query: (data) => ({
        url: API_ENDPOINTS.ADD_VEHICLE,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Vehicle'],
    }),

    // Document endpoints
    getDocuments: builder.query<ApiResponse<Document[]>, void>({
      query: () => API_ENDPOINTS.GET_DOCUMENTS,
      providesTags: ['Document'],
    }),

    uploadDocument: builder.mutation<
      ApiResponse<Document>,
      FormData
    >({
      query: (data) => ({
        url: API_ENDPOINTS.UPLOAD_DOCUMENT,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Document'],
    }),

    // Bank account endpoints
    getBankAccounts: builder.query<ApiResponse<BankAccount[]>, void>({
      query: () => API_ENDPOINTS.GET_BANK_ACCOUNTS,
      providesTags: ['BankAccount'],
    }),

    addBankAccount: builder.mutation<
      ApiResponse<BankAccount>,
      Partial<BankAccount>
    >({
      query: (data) => ({
        url: API_ENDPOINTS.ADD_BANK_ACCOUNT,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['BankAccount'],
    }),

    // Order endpoints
    getAvailableOrders: builder.query<
      ApiResponse<Order[]>,
      { latitude: number; longitude: number; radius?: number }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.GET_AVAILABLE_ORDERS,
        params,
      }),
      providesTags: ['Order'],
    }),

    getOrderDetails: builder.query<
      ApiResponse<Order>,
      string
    >({
      query: (orderId) => `${API_ENDPOINTS.GET_ORDER_DETAILS}/${orderId}`,
      providesTags: ['Order'],
    }),

    acceptOrder: builder.mutation<
      ApiResponse<Order>,
      string
    >({
      query: (orderId) => ({
        url: `${API_ENDPOINTS.ACCEPT_ORDER}/${orderId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Order'],
    }),

    rejectOrder: builder.mutation<
      ApiResponse<{ success: boolean }>,
      { orderId: string; reason: string }
    >({
      query: ({ orderId, reason }) => ({
        url: `${API_ENDPOINTS.REJECT_ORDER}/${orderId}`,
        method: 'POST',
        body: { reason },
      }),
      invalidatesTags: ['Order'],
    }),

    updateOrderStatus: builder.mutation<
      ApiResponse<Order>,
      { orderId: string; status: string; location?: { latitude: number; longitude: number } }
    >({
      query: ({ orderId, ...data }) => ({
        url: `${API_ENDPOINTS.UPDATE_ORDER_STATUS}/${orderId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Order'],
    }),

    getActiveOrders: builder.query<ApiResponse<Order[]>, void>({
      query: () => API_ENDPOINTS.GET_ACTIVE_ORDERS,
      providesTags: ['Order'],
    }),

    getOrderHistory: builder.query<
      PaginatedResponse<Order>,
      { page?: number; limit?: number; startDate?: string; endDate?: string }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.GET_ORDER_HISTORY,
        params,
      }),
      providesTags: ['Order'],
    }),

    // Earnings endpoints
    getEarningsSummary: builder.query<ApiResponse<EarningsSummary>, void>({
      query: () => API_ENDPOINTS.GET_EARNINGS_SUMMARY,
      providesTags: ['Earnings'],
    }),

    getDailyEarnings: builder.query<
      ApiResponse<Earnings[]>,
      { date: string }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.GET_DAILY_EARNINGS,
        params,
      }),
      providesTags: ['Earnings'],
    }),

    getWeeklyEarnings: builder.query<
      ApiResponse<Earnings[]>,
      { week: string; year: string }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.GET_WEEKLY_EARNINGS,
        params,
      }),
      providesTags: ['Earnings'],
    }),

    getMonthlyEarnings: builder.query<
      ApiResponse<Earnings[]>,
      { month: string; year: string }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.GET_MONTHLY_EARNINGS,
        params,
      }),
      providesTags: ['Earnings'],
    }),

    getPayoutHistory: builder.query<
      PaginatedResponse<Payout>,
      { page?: number; limit?: number }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.GET_PAYOUT_HISTORY,
        params,
      }),
      providesTags: ['Earnings'],
    }),

    requestPayout: builder.mutation<
      ApiResponse<Payout>,
      { amount: number; bankAccountId: string }
    >({
      query: (data) => ({
        url: API_ENDPOINTS.REQUEST_PAYOUT,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Earnings'],
    }),

    // Performance endpoints
    getPerformance: builder.query<ApiResponse<Performance>, void>({
      query: () => API_ENDPOINTS.GET_PERFORMANCE,
      providesTags: ['Performance'],
    }),

    // Location endpoints
    updateLocation: builder.mutation<
      ApiResponse<{ success: boolean }>,
      { latitude: number; longitude: number; accuracy?: number }
    >({
      query: (data) => ({
        url: API_ENDPOINTS.UPDATE_LOCATION,
        method: 'POST',
        body: data,
      }),
    }),

    // Communication endpoints
    sendMessage: builder.mutation<
      ApiResponse<{ success: boolean }>,
      { orderId: string; message: string; type: 'text' | 'image' }
    >({
      query: (data) => ({
        url: API_ENDPOINTS.SEND_MESSAGE,
        method: 'POST',
        body: data,
      }),
    }),

    getChatHistory: builder.query<
      ApiResponse<any[]>,
      string
    >({
      query: (orderId) => `${API_ENDPOINTS.GET_CHAT_HISTORY}/${orderId}`,
    }),

    // Support endpoints
    createSupportTicket: builder.mutation<
      ApiResponse<{ ticketId: string }>,
      { category: string; subject: string; description: string; attachments?: string[] }
    >({
      query: (data) => ({
        url: API_ENDPOINTS.CREATE_SUPPORT_TICKET,
        method: 'POST',
        body: data,
      }),
    }),

    // Notifications endpoints
    getNotifications: builder.query<
      PaginatedResponse<Notification>,
      { page?: number; limit?: number }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.GET_NOTIFICATIONS,
        params,
      }),
      providesTags: ['Notification'],
    }),

    markNotificationRead: builder.mutation<
      ApiResponse<{ success: boolean }>,
      string
    >({
      query: (notificationId) => ({
        url: `${API_ENDPOINTS.MARK_NOTIFICATION_READ}/${notificationId}`,
        method: 'PUT',
      }),
      invalidatesTags: ['Notification'],
    }),
  }),
});

// Export hooks
export const {
  // Authentication
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLoginMutation,
  useRegisterMutation,
  
  // User profile
  useGetProfileQuery,
  useUpdateProfileMutation,
  
  // Vehicle
  useGetVehiclesQuery,
  useAddVehicleMutation,
  
  // Document
  useGetDocumentsQuery,
  useUploadDocumentMutation,
  
  // Bank account
  useGetBankAccountsQuery,
  useAddBankAccountMutation,
  
  // Orders
  useGetAvailableOrdersQuery,
  useGetOrderDetailsQuery,
  useAcceptOrderMutation,
  useRejectOrderMutation,
  useUpdateOrderStatusMutation,
  useGetActiveOrdersQuery,
  useGetOrderHistoryQuery,
  
  // Earnings
  useGetEarningsSummaryQuery,
  useGetDailyEarningsQuery,
  useGetWeeklyEarningsQuery,
  useGetMonthlyEarningsQuery,
  useGetPayoutHistoryQuery,
  useRequestPayoutMutation,
  
  // Performance
  useGetPerformanceQuery,
  
  // Location
  useUpdateLocationMutation,
  
  // Communication
  useSendMessageMutation,
  useGetChatHistoryQuery,
  
  // Support
  useCreateSupportTicketMutation,
  
  // Notifications
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
} = api;