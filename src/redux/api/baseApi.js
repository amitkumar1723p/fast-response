// 📁 src/redux/api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getToken } from '../../utils/keychainStorage';

export const baseApi = createApi({
  reducerPath: 'api',
  
  baseQuery: fetchBaseQuery({
       baseUrl: 'https://3171ba58c32d.ngrok-free.app', // ✅ Replace this÷
    prepareHeaders: async headers => {
      const token = await getToken();
      if (token) headers.set('Authorization', `Bearer ${token}`);
      headers.set('x-client-type', 'mobile-app');

      return headers;
    },
    tagTypes: ['Category', 'Service'],
  }),

  endpoints: () => ({}),
});
