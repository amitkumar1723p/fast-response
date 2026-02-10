



import { baseApi } from './baseApi';

export const bookingApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        myBooking: builder.query({
            query: (params) => ({
                url: '/api/getAllWork',
                params,
            }),
             providesTags: ['MyBookings'], // ✅ ADD THIS
            keepUnusedDataFor: 60,
            refetchOnFocus: false,
        }),
 

   // ✅ NEW: Tracking API (GET)
    getSingleBooking: builder.query({
      query: (workId) => `/api/client-work/${workId}`,
    }),


    }),
    endpoints: (builder) => ({
        myBooking: builder.query({
            query: (params) => ({
                url: '/api/getAllWork',
                params,
            }),
             providesTags: [''], // ✅ ADD THIS
            keepUnusedDataFor: 60,
            refetchOnFocus: false,
        }),
 

   // ✅ NEW: Tracking API (GET)
    getSingleBooking: builder.query({
      query: (workId) => `/api/client-work/${workId}`,
    }),


    }),
});

export const {
    useMyBookingQuery,
    useGetSingleBookingQuery,
} = bookingApi;



