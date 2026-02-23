import { createSlice } from "@reduxjs/toolkit";
import mmkvStorage from "../../utils/mmkvstorage";

const STORAGE_KEY = "RUNNING_TECHNICIAN_JOB";

const initialState = {
  runningJob: mmkvStorage.getItem(STORAGE_KEY) || null,
};

const runningJobSlice = createSlice({
  name: "runningJob",
  initialState,
  reducers: {
    setRunningJob: (state, action) => {
      state.runningJob = action.payload;
      mmkvStorage.setItem(STORAGE_KEY, action.payload);
    },

    clearRunningJob: (state) => {
      state.runningJob = null;
      mmkvStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const { setRunningJob, clearRunningJob } =
  runningJobSlice.actions;

export default runningJobSlice.reducer;