import { baseApi } from './baseApi';

export const notificationApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    saveFcmToken: builder.mutation({
      query: body => ({
        url: '/api/user/fcm-token',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useSaveFcmTokenMutation,
} = notificationApi;
