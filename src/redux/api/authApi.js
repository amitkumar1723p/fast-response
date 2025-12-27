// 📁 src/redux/api/authApi.js
import { baseApi } from './baseApi';

export const authApi = baseApi.injectEndpoints({
  endpoints: builder => ({


    sendOtp: builder.mutation({
      query: body => ({
        url: '/phone/sendotp',
        method: 'POST',
        body,
      }),
    }),




    verifyOtp: builder.mutation({
      query: body => ({
        url: '/phone/verifyotp',
        method: 'POST',
        body,
      }),
    }),



    completeProfile: builder.mutation({
      query: (body) => {
        console.log(body, "profile completer")

        return {
          url: "/phone/setprofile",
          method: "POST",
          body,
        };
      },
    }),









  }),
});
export const {
  useSendOtpMutation,
  useVerifyOtpMutation,
  useCompleteProfileMutation
} = authApi;
