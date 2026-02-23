
// 📁 src/redux/api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getToken } from '../../utils/keychainStorage';
import { removeAuth } from '../../utils/authStorage';

const baseQuery = fetchBaseQuery({
  //baseUrl: 'https://469456e36ad3.ngrok-free.app/',
   // baseUrl: 'https://react-native-pz5p.onrender.com/',
 baseUrl :'https://9af0-2401-4900-8842-575f-fcaf-9cdd-7733-b03e.ngrok-free.app',
  
  //  baseUrl: 'https://2a53-2401-4900-8842-279d-59c8-4e18-f280-c87e.ngrok-free.app'  ,

  //  baseUrl: 'https://3c9c-2401-4900-8842-428-b8a3-1cc0-513b-68f0.ngrok-free.app',

  prepareHeaders: async headers => {
    const token = await getToken();

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
      //    headers.set('Authorizatio  n', `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzkyOGMyYzIxNjczYjVkZDFkODZjZCIsImVtYWlsIjoiY2h1Z2VuNzQzQGdtYWlsLmNvbSIsInJvbGUiOiJjbGllbnQiLCJpYXQiOjE3Njg1NDcwNTUsImV4cCI6MTc2OTE1MTg1NX0.7nj6Ptbk-z7IWBN0vv6kVw3F58gg8c3PPXGJf74josg`);
    }
    headers.set('x-client-type', 'mobile-app');
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);
  console.log(result.error, "result.error")
  // if token expire logout user manually  ---start
  // 🔥 TOKEN EXPIRED / INVALID
  if (result?.error?.status === 401 || result?.error?.status === 403) {
    console.log('🚨 Token expired → logout');

    await removeAuth();   // 🔥 clear keychain + mmkv + trigger auth change
  }

  // if token expire logout user manually  ---end

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Category', 'Service'],
  endpoints: () => ({}),
});
