 

// import { createSlice } from "@reduxjs/toolkit";

// const searchSlice = createSlice({
//   name: "search",
//   initialState: {
//     loading: false,
//     results: [],
//     category: null,
//     specialization: null,
//     query: "",
//   },
//   reducers: {
//     searchStarted: (state, action) => {
//       state.loading = true;
//       state.category = action.payload.category;
//       state.specialization = action.payload.specialization;
//       state.query = action.payload.query;
//     },
//     searchSuccess: (state, action) => {
//       state.loading = false;
//       state.results = action.payload;
//     },
//     searchFailed: (state) => {
//       state.loading = false;
//     },
//     clearSearch: () => ({
//       loading: false,
//       results: [],
//       category: null,
//       specialization: null,
//       query: "",
//     }),
//   },
// });

// export const {
//   searchStarted,
//   searchSuccess,
//   searchFailed,
//   clearSearch,
// } = searchSlice.actions;

// export default searchSlice.reducer;



// redux/slices/searchSlice.js
import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    category: null,
    specialization: null,
    query: "",
  },
  reducers: {
    searchStarted: (state, action) => {
      state.category = action.payload.category;
      state.specialization = action.payload.specialization;
      state.query = action.payload.query;
    },
    clearSearch: () => ({
      category: null,
      specialization: null,
      query: "",
    }),
  },
});

export const { searchStarted, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
