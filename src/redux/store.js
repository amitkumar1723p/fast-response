// 📁 src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from './api/baseApi.js';
import alertReducer from './slices/alertSlice.js';
import techniciansReducer from './slices/techniciansSlice';
import searchReducer from "./slices/searchSlice.js";
// import authReducer from './slices/authSlice.js';
import locationReducer from "./slices/locationSlice.js";
import { googlePlacesApi } from "./api/googlePlacesApi";
import selectedTechnicianReducer from "./slices/selectedTechnicianSlice";
export const store = configureStore({
  reducer: {
    // auth: alertReducer,
    search: searchReducer,
    technicians: techniciansReducer,
    selectedTechnician: selectedTechnicianReducer, // ✅ ADD THIS
    alert: alertReducer,
    location: locationReducer, // 👈 ADD THIS
    [baseApi.reducerPath]: baseApi.reducer,
    [googlePlacesApi.reducerPath]: googlePlacesApi.reducer,

  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(baseApi.middleware, googlePlacesApi.middleware),
  // ⚠️ NOTE: `enhancers` का इस्तेमाल करें remotedev जोड़ने के लिए
  // enhancers: [devToolsEnhancer({ realtime: true })],
});
