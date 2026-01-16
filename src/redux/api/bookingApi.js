



import { baseApi } from './baseApi';

export const bookingApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        myBooking: builder.query({
            query: (params) => ({
                url: '/api/getAllWork',
                params,
            }),
            keepUnusedDataFor: 60,
            refetchOnFocus: false,
        }),


    }),
});

export const {
    useMyBookingQuery,
} = bookingApi;



