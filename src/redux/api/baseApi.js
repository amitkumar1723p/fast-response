// 📁 src/redux/api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getToken } from '../../utils/keychainStorage';

export const baseApi = createApi({
  reducerPath: 'api',
  tagTypes: ['Category', 'Service'],
  baseQuery: fetchBaseQuery({
    // baseUrl: 'http://192.168.1.2:5000', // ✅ Replace this
    baseUrl: 'https://3dc833002228.ngrok-free.app/', // ✅ Replace this

    prepareHeaders: async headers => {
      const token = await getToken();
      if (token) headers.set('Authorization', `Bearer ${token}`);
      headers.set('x-client-type', 'mobile-app');

      return headers;
    },
  }),

  endpoints: () => ({}),
});
