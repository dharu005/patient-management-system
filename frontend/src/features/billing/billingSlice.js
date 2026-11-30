/**import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'; import {api} from '../../app/api'; export const fetchBills=createAsyncThunk('billing/fetch',async()=>(await api.get('/bills')).data); /** export const createBill=createAsyncThunk('billing/create',async(data)=>(await api.post('/bills',data)).data);**/ /** export const createBill = createAsyncThunk(
  'billing/create',
  async (data) => (await api.post('/bills', data)).data
); export const payBill=createAsyncThunk('billing/pay',async(billId)=>(await api.post('/payments/order',{billId})).data); const s=createSlice({name:'billing',initialState:{items:[],loading:false,error:null,paymentLoading:false},reducers:{},extraReducers:b=>{b.addCase(fetchBills.pending,x=>{x.loading=true}).addCase(fetchBills.fulfilled,(x,a)=>{x.loading=false;x.items=a.payload}).addCase(fetchBills.rejected,(x,a)=>{x.loading=false;x.error=a.error.message}).addCase(createBill.fulfilled,(x,a)=>{x.items.unshift(a.payload)}).addCase(payBill.pending,x=>{x.paymentLoading=true}).addCase(payBill.fulfilled,x=>{x.paymentLoading=false}).addCase(payBill.rejected,(x,a)=>{x.paymentLoading=false;x.error=a.error.message});}}); export default s.reducer;
**/

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../app/api';

// Fetch all bills
export const fetchBills = createAsyncThunk(
  'billing/fetch',
  async () => (await api.get('/bills')).data
);

// Create a bill
export const createBill = createAsyncThunk(
  'billing/create',
  async (data) => (await api.post('/bills', data)).data
);

// Original Razorpay order API (kept for reference)
export const payBill = createAsyncThunk(
  'billing/pay',
  async (billId) => (await api.post('/payments/order', { billId })).data
);

// Mock payment API
export const mockPayBill = createAsyncThunk(
  'billing/mockPay',
  async ({ billId, result }) =>
    (await api.post('/payments/mock', { billId, result })).data
);

const s = createSlice({
  name: 'billing',

  initialState: {
    items: [],
    loading: false,
    error: null,
    paymentLoading: false,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchBills.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBills.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBills.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createBill.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(mockPayBill.pending, (state) => {
        state.paymentLoading = true;
        state.error = null;
      })
      .addCase(mockPayBill.fulfilled, (state) => {
        state.paymentLoading = false;
      })
      .addCase(mockPayBill.rejected, (state, action) => {
        state.paymentLoading = false;
        state.error = action.error.message;
      })
      .addCase(payBill.pending, (state) => {
        state.paymentLoading = true;
      })
      .addCase(payBill.fulfilled, (state) => {
        state.paymentLoading = false;
      })
      .addCase(payBill.rejected, (state, action) => {
        state.paymentLoading = false;
        state.error = action.error.message;
      });
  },
});

export default s.reducer;
