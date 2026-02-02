import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const GOOGLE_KEY = "AIzaSyBCL1YSGdoJrvFfOqWso1fyQUcaYVm6qMw";

export const googlePlacesApi = createApi({
  reducerPath: "googlePlacesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://maps.googleapis.com/maps/api/place/",
  }),
  endpoints: (builder) => ({
    autoComplete: builder.query({
      query: (text) =>
        `autocomplete/json?input=${text}&components=country:in&key=${GOOGLE_KEY}`,
    }),

    placeDetails: builder.query({
      query: (placeId) =>
        `details/json?place_id=${placeId}&key=${GOOGLE_KEY}`,
    }),
  }),
});

export const {
  useLazyAutoCompleteQuery,
  useLazyPlaceDetailsQuery,
} = googlePlacesApi;
