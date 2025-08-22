import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Earnings, EarningsSummary, Payout, EarningsState } from '../../types';

const initialState: EarningsState = {
  summary: null,
  dailyEarnings: [],
  payouts: [],
  isLoading: false,
  error: null,
};

const earningsSlice = createSlice({
  name: 'earnings',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    
    setSummary: (state, action: PayloadAction<EarningsSummary>) => {
      state.summary = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    
    setDailyEarnings: (state, action: PayloadAction<Earnings[]>) => {
      state.dailyEarnings = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    
    addDailyEarning: (state, action: PayloadAction<Earnings>) => {
      const earning = action.payload;
      const existingIndex = state.dailyEarnings.findIndex(e => e.id === earning.id);
      
      if (existingIndex === -1) {
        state.dailyEarnings.push(earning);
      } else {
        state.dailyEarnings[existingIndex] = earning;
      }
      
      // Update summary if available
      if (state.summary) {
        state.summary.today += earning.netEarnings;
        state.summary.totalOrders += 1;
      }
    },
    
    setPayouts: (state, action: PayloadAction<Payout[]>) => {
      state.payouts = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    
    addPayout: (state, action: PayloadAction<Payout>) => {
      const payout = action.payload;
      const existingIndex = state.payouts.findIndex(p => p.id === payout.id);
      
      if (existingIndex === -1) {
        state.payouts.unshift(payout); // Add to beginning
      } else {
        state.payouts[existingIndex] = payout;
      }
    },
    
    updatePayoutStatus: (state, action: PayloadAction<{ payoutId: string; status: string; transactionId?: string }>) => {
      const { payoutId, status, transactionId } = action.payload;
      const payoutIndex = state.payouts.findIndex(p => p.id === payoutId);
      
      if (payoutIndex !== -1) {
        state.payouts[payoutIndex].status = status as any;
        if (transactionId) {
          state.payouts[payoutIndex].transactionId = transactionId;
        }
        if (status === 'completed') {
          state.payouts[payoutIndex].processedAt = new Date().toISOString();
        }
      }
    },
    
    updateSummaryField: (state, action: PayloadAction<Partial<EarningsSummary>>) => {
      if (state.summary) {
        state.summary = { ...state.summary, ...action.payload };
      }
    },
    
    incrementTodayEarnings: (state, action: PayloadAction<number>) => {
      if (state.summary) {
        state.summary.today += action.payload;
      }
    },
    
    incrementWeekEarnings: (state, action: PayloadAction<number>) => {
      if (state.summary) {
        state.summary.week += action.payload;
      }
    },
    
    incrementMonthEarnings: (state, action: PayloadAction<number>) => {
      if (state.summary) {
        state.summary.month += action.payload;
      }
    },
    
    clearEarnings: (state) => {
      state.summary = null;
      state.dailyEarnings = [];
      state.payouts = [];
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setSummary,
  setDailyEarnings,
  addDailyEarning,
  setPayouts,
  addPayout,
  updatePayoutStatus,
  updateSummaryField,
  incrementTodayEarnings,
  incrementWeekEarnings,
  incrementMonthEarnings,
  clearEarnings,
} = earningsSlice.actions;

export default earningsSlice.reducer;