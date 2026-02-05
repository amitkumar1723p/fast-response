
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
    // Trakcing: builder.mutation({
    //   query: body => ({
    //     url: 'api/work/book-technician',
    //     method: 'POST',
    //     body,
    //   }),
    // }),

      getTracking: builder.query({
      query: (workId) => `/api/track-technician/${workId}`,
    }),
   
    // ✅ NEW: Tracking API (GET)
    // 🔹 ✅ TRACKING STATUS (GET)
    getTrackingStatus: builder.query({
      query: (workId) => `/api/work/status/${workId}`,
      providesTags: (result, error, workId) => [
        { type: 'Tracking', id: workId },
      ],
    }),

  }),
});
export const {

  useGetMatchTechniciansMutation,
  useConfrimBookingMutation,
    useGetTrackingStatusQuery, // ✅ correct hook
  // ✅ export tracking hook
  useGetTrackingQuery,


} = trackBooking;
