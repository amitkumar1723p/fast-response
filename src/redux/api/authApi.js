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


        return {
          url: "/phone/setprofile",
          method: "POST",
          body,
        };
      },
    }),


    editProfile: builder.mutation({
      query: ({ userId, userData }) => ({
        url: `/profile/update-client/${userId}`, // 👈 ID params me
        method: 'PATCH',// ya PUT
        body: userData, // 👈 payload
      }),
    }),
      technicianLogin: builder.mutation({
      query: body => ({
        url: '/phone/sendotp',
        method: 'POST',
        body,
      }),
    }),








  }),
});
export const {
  useSendOtpMutation,
  useVerifyOtpMutation,
  useCompleteProfileMutation,
  useEditProfileMutation,
  useTechnicianLoginMutation
} = authApi;
