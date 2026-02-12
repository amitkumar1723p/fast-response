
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
      invalidatesTags: ['MyBookings', 'myBookingStatus'], // ✅ yahan hona chahiye
    }),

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

    getTrackingStatus: builder.query({
      query: (workId) => `/api/work/status/${workId}`,
      providesTags: (result, error, workId) => [
        { type: 'Tracking', id: workId },
      ],
    }),

    CancleBooking: builder.mutation({
      query: ({ workId, cancelReason }) => {

        console.log("🔥 Cancel Booking API Called");
        console.log("Work ID:", workId);
        console.log("Cancel Reason:", cancelReason);

        return {
          url: `/api/cancel-order/${workId}`,
          method: 'POST',
          body: { cancelReason },
        };
      },

      invalidatesTags: ['MyBookings', 'myBookingStatus'],
    }),


    rescheduleBooking: builder.mutation({
      query: ({ workId, ...body }) => ({
        url: `/api/re-order/${workId}`,
        method: 'POST',
        body,
      }),
    }),


  }),
});
export const {

  useGetMatchTechniciansMutation,
  useConfrimBookingMutation,
  useGetTrackingStatusQuery, // ✅ correct hook
  useRescheduleBookingMutation,
  useCancleBookingMutation,
  useGetTrackingQuery,


} = trackBooking;
