// // 📁 src/redux/store.js
// import { configureStore } from '@reduxjs/toolkit';
// import { baseApi } from './api/baseApi.js';
// import alertReducer from './slices/alertSlice.js';
// import techniciansReducer from './slices/techniciansSlice';
// import searchReducer from "./slices/searchSlice.js";
// // import authReducer from './slices/authSlice.js';
// import locationReducer from "./slices/locationSlice.js";
// import { googlePlacesApi } from "./api/googlePlacesApi";
// import selectedTechnicianReducer from "./slices/selectedTechnicianSlice";
// export const store = configureStore({
//   reducer: {
//     // auth: alertReducer,
//     search: searchReducer,
//     technicians: techniciansReducer,
//     selectedTechnician: selectedTechnicianReducer, // ✅ ADD THIS
//     alert: alertReducer,
//     location: locationReducer, // 👈 ADD THIS
//     [baseApi.reducerPath]: baseApi.reducer,
//     [googlePlacesApi.reducerPath]: googlePlacesApi.reducer,

//   },
//   middleware: getDefaultMiddleware =>
//     getDefaultMiddleware().concat(baseApi.middleware, googlePlacesApi.middleware),
//   // ⚠️ NOTE: `enhancers` का इस्तेमाल करें remotedev जोड़ने के लिए
//   // enhancers: [devToolsEnhancer({ realtime: true })],
// });
// 📁 src/redux/store.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";

import alertReducer from "./slices/alertSlice";
import techniciansReducer from "./slices/techniciansSlice";
import searchReducer from "./slices/searchSlice";
import locationReducer from "./slices/locationSlice";
import selectedTechnicianReducer from "./slices/selectedTechnicianSlice";

import { baseApi } from "./api/baseApi";
import { googlePlacesApi } from "./api/googlePlacesApi";

/* ---------------------------------- */
/* 🔥 Combine all reducers             */
/* ---------------------------------- */
const appReducer = combineReducers({
  search: searchReducer,
  technicians: techniciansReducer,
  selectedTechnician: selectedTechnicianReducer,
  alert: alertReducer,
  location: locationReducer,

  // RTK Query reducers
  [baseApi.reducerPath]: baseApi.reducer,
  [googlePlacesApi.reducerPath]: googlePlacesApi.reducer,
});

/* ---------------------------------- */
/* 💣 Root reducer (LOGOUT RESET)      */
/* ---------------------------------- */
const rootReducer = (state, action) => {
  if (action.type === "LOGOUT") {
    state = undefined; // 🔥 poora redux + rtk query reset
  }
  return appReducer(state, action);
};

/* ---------------------------------- */
/* 🏗️ Store                            */
/* ---------------------------------- */
export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(
      baseApi.middleware,
      googlePlacesApi.middleware
    ),
});
