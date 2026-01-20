  // // 📁 src/redux/api/baseApi.js
  // import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
  // import { getToken } from '../../utils/keychainStorage';

  // export const baseApi = createApi({
  //   reducerPath: 'api',
  //   baseQuery: fetchBaseQuery({
      
  //       //  baseUrl: 'https://fastresponse.onrender.com', // ✅ Replace this÷
  //       baseUrl: 'https://e00e2d791996.ngrok-free.app/', // ✅ Replace this÷
  //     prepareHeaders: async headers => {
  //       const token = await getToken();
  //       if (token) headers.set('Authorization', `Bearer ${token}`);
  //       headers.set('x-client-type', 'mobile-app');

  //       return headers;
  //     },
  //     tagTypes: ['Category', 'Service'],

  //   }),

  //   endpoints: () => ({}),
  // });


  // 📁 src/redux/api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getToken } from '../../utils/keychainStorage';
import { removeAuth } from '../../utils/authStorage';

const baseQuery = fetchBaseQuery({
  // baseUrl: 'https://fastresponse.onrender.com',
  baseUrl: 'https://590e28b64fd6.ngrok-free.app',
  prepareHeaders: async headers => {
    const token = await getToken();
    if (token) {
       // headers.set('Authorization', `Bearer ${token}`);
     headers.set('Authorization', `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzkyOGMyYzIxNjczYjVkZDFkODZjZCIsImVtYWlsIjoiY2h1Z2VuNzQzQGdtYWlsLmNvbSIsInJvbGUiOiJjbGllbnQiLCJpYXQiOjE3Njg1NDcwNTUsImV4cCI6MTc2OTE1MTg1NX0.7nj6Ptbk-z7IWBN0vv6kVw3F58gg8c3PPXGJf74josg`);
    }
    headers.set('x-client-type', 'mobile-app');
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);
 console.log(result.error ,"result.error")
     // if token expire logout user manually  ---start
  // 🔥 TOKEN EXPIRED / INVALID
  if (result?.error?.status === 401 || result?.error?.status === 403) {
    console.log('🚨 Token expired → logout');

    await removeAuth();   // 🔥 clear keychain + mmkv + trigger auth change
  }

   // if token expire logout user manually  ---end
     console.log(result  ,"result")
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Category', 'Service'],
  endpoints: () => ({}),
});
