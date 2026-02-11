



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


        myBookingStatus: builder.query({
            query: (params) => ({
                url: '/api/getAllWork',
                params,
            }),
             providesTags: ['myBookingStatus'], // ✅ ADD THIS
            keepUnusedDataFor: 30,
            refetchOnFocus: false,
        }),

    }),

});

export const {
    useMyBookingQuery,
    useMyBookingStatusQuery,
    useGetSingleBookingQuery,
     useLazyMyBookingStatusQuery,   // 👈 ADD THIS
} = bookingApi;



