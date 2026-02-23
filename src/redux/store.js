 
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import runningJobReducer from "./slices/runningJobSlice";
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
    runningJob: runningJobReducer,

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
