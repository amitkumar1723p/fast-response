// redux/slices/selectedTechnicianSlice.js
import { createSlice } from "@reduxjs/toolkit";

const selectedTechnicianSlice = createSlice({
  name: "selectedTechnician",
  initialState: {
    confrimBookingScreenData: null,

  },
  reducers: {
    selectTechnician: (state, action) => {
          console.log(action.payload ,)
      state.confrimBookingScreenData = action.payload;
    },
    clearTechnician: (state) => {
      state.confrimBookingScreenData = null;
    },
  },
});

export const { selectTechnician, clearTechnician } =
  selectedTechnicianSlice.actions;

export default selectedTechnicianSlice.reducer;
