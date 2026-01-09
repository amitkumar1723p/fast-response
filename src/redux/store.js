// 📁 src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from './api/baseApi.js';
import alertReducer from './slices/alertSlice.js';
import techniciansReducer from './slices/techniciansSlice';

// import authReducer from './slices/authSlice.js';
import locationReducer from "./slices/locationSlice.js";
export const store = configureStore({
  reducer: {
    // auth: alertReducer,
    technicians: techniciansReducer,
    alert: alertReducer,
    location: locationReducer, // 👈 ADD THIS
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(baseApi.middleware),
  // ⚠️ NOTE: `enhancers` का इस्तेमाल करें remotedev जोड़ने के लिए
  // enhancers: [devToolsEnhancer({ realtime: true })],
});
