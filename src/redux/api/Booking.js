  // 📁 src/redux/api/authApi.js
  import { baseApi } from './baseApi';

  export const authApi = baseApi.injectEndpoints({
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
      }),
  // api/work/book-technician 

    }),
  });
  export const {
   
    useGetMatchTechniciansMutation ,
    useConfrimBookingMutation
   

  } = authApi;
