import { baseApi } from './baseApi';

export const notificationApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    saveFcmToken: builder.mutation({
      query: body => ({
        url: '/notification/save-fcm-token',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useSaveFcmTokenMutation,
} = notificationApi;
