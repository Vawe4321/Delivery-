import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Order, OrderState } from '../../types';

const initialState: OrderState = {
  availableOrders: [],
  activeOrders: [],
  orderHistory: [],
  currentOrder: null,
  isLoading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    
    setAvailableOrders: (state, action: PayloadAction<Order[]>) => {
      state.availableOrders = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    
    setActiveOrders: (state, action: PayloadAction<Order[]>) => {
      state.activeOrders = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    
    setOrderHistory: (state, action: PayloadAction<Order[]>) => {
      state.orderHistory = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    
    setCurrentOrder: (state, action: PayloadAction<Order | null>) => {
      state.currentOrder = action.payload;
    },
    
    updateOrderStatus: (state, action: PayloadAction<{ orderId: string; status: string }>) => {
      const { orderId, status } = action.payload;
      
      // Update in available orders
      const availableIndex = state.availableOrders.findIndex(order => order.id === orderId);
      if (availableIndex !== -1) {
        state.availableOrders[availableIndex].status = status as any;
      }
      
      // Update in active orders
      const activeIndex = state.activeOrders.findIndex(order => order.id === orderId);
      if (activeIndex !== -1) {
        state.activeOrders[activeIndex].status = status as any;
      }
      
      // Update current order
      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder.status = status as any;
      }
    },
    
    addToActiveOrders: (state, action: PayloadAction<Order>) => {
      const order = action.payload;
      
      // Remove from available orders
      state.availableOrders = state.availableOrders.filter(o => o.id !== order.id);
      
      // Add to active orders if not already present
      const existingIndex = state.activeOrders.findIndex(o => o.id === order.id);
      if (existingIndex === -1) {
        state.activeOrders.push(order);
      } else {
        state.activeOrders[existingIndex] = order;
      }
      
      // Set as current order
      state.currentOrder = order;
    },
    
    removeFromActiveOrders: (state, action: PayloadAction<string>) => {
      const orderId = action.payload;
      
      // Remove from active orders
      state.activeOrders = state.activeOrders.filter(order => order.id !== orderId);
      
      // Clear current order if it matches
      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder = null;
      }
    },
    
    addToOrderHistory: (state, action: PayloadAction<Order>) => {
      const order = action.payload;
      
      // Add to history if not already present
      const existingIndex = state.orderHistory.findIndex(o => o.id === order.id);
      if (existingIndex === -1) {
        state.orderHistory.unshift(order); // Add to beginning
      } else {
        state.orderHistory[existingIndex] = order;
      }
      
      // Remove from active orders
      state.activeOrders = state.activeOrders.filter(o => o.id !== order.id);
      
      // Clear current order if it matches
      if (state.currentOrder && state.currentOrder.id === order.id) {
        state.currentOrder = null;
      }
    },
    
    clearOrders: (state) => {
      state.availableOrders = [];
      state.activeOrders = [];
      state.currentOrder = null;
      state.error = null;
    },
    
    refreshAvailableOrders: (state) => {
      state.isLoading = true;
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setError,
  setAvailableOrders,
  setActiveOrders,
  setOrderHistory,
  setCurrentOrder,
  updateOrderStatus,
  addToActiveOrders,
  removeFromActiveOrders,
  addToOrderHistory,
  clearOrders,
  refreshAvailableOrders,
} = orderSlice.actions;

export default orderSlice.reducer;