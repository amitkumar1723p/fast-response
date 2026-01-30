    import { createSlice } from "@reduxjs/toolkit";
    import mmkvStorage from "../../utils/mmkvstorage";

    const STORAGE_KEY = "USER_LOCATION";

    const initialState = {
        userLocation: mmkvStorage.getItem(STORAGE_KEY) || null, // 👈 hydrate
    };

    const locationSlice = createSlice({
        name: "location",
        initialState,
        reducers: {
            setUserLocation: (state, action) => {
                state.userLocation = action.payload;
                // 💾 save to MMKV
                mmkvStorage.setItem(STORAGE_KEY, action.payload);
            },

            clearUserLocation: (state) => {
                state.userLocation = null;

                // 🗑 remove from MMKV
                mmkvStorage.removeItem(STORAGE_KEY);
            },
        },
    });

    export const { setUserLocation, clearUserLocation } = locationSlice.actions;
    export default locationSlice.reducer;
