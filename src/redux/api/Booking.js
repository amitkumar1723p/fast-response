  // 📁 src/redux/api/authApi.js
  import { baseApi } from './baseApi';

  export const authApi = baseApi.injectEndpoints({
    endpoints: builder => ({


      bookNow: builder.mutation({
        query: body => ({
          url: '/api/work/create',
          method: 'POST',
          body,
        }),
      }),


    }),
  });
  export const {
    useBookNowMutation,
   

  } = authApi;
