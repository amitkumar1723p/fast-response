
import { baseApi } from './baseApi';

export const trackBooking = baseApi.injectEndpoints({
  endpoints: builder => ({

    getMatchTechnicians: builder.mutation({
      query: body => ({
        url: '/api/work/create',
        method: 'POST',
        body,
      }),
    }),

    confrimBooking: builder.mutation({
      query: body => ({
        url: 'api/work/book-technician',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['MyBookings'], // ✅ yahan hona chahiye
    }),
    Trakcing: builder.mutation({
      query: body => ({
        url: 'api/work/book-technician',
        method: 'POST',
        body,
      }),
    }),

    // ✅ NEW: Tracking API (GET)
    getTracking: builder.query({
      query: (workId) => `/api/track-technician/${workId}`,
    }),

  }),
});
export const {

  useGetMatchTechniciansMutation,
  useConfrimBookingMutation,
  // ✅ export tracking hook
  useGetTrackingQuery,


} = trackBooking;
