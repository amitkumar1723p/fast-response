
// 📁 src/redux/api/baseApi.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getToken } from '../../utils/keychainStorage';
import { removeAuth } from '../../utils/authStorage';

// const baseQuery = fetchBaseQuery({
//   // /  baseUrl: 'https://9af0-2401-4900-8842-575f-fcaf-9cdd-7733-b03e.ngrok-free.app',

//   baseUrl: 'https://react-native-pz5p.onrender.com/',
//   //  baseUrl: 'https://parent-tracker-backend.onrender.com/',



//   prepareHeaders: async headers => {
//     const token = await getToken();

//     if (token) {
//       headers.set('Authorization', `Bearer ${token}`);
//       //    headers.set('Authorizatio  n', `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzkyOGMyYzIxNjczYjVkZDFkODZjZCIsImVtYWlsIjoiY2h1Z2VuNzQzQGdtYWlsLmNvbSIsInJvbGUiOiJjbGllbnQiLCJpYXQiOjE3Njg1NDcwNTUsImV4cCI6MTc2OTE1MTg1NX0.7nj6Ptbk-z7IWBN0vv6kVw3F58gg8c3PPXGJf74josg`);
//     }
//     headers.set('x-client-type', 'mobile-app');
//     return headers;
//   },
// });


const baseQuery = fetchBaseQuery({
  // /  baseUrl: 'https://9af0-2401-4900-8842-575f-fcaf-9cdd-7733-b03e.ngrok-free.app',

  //  baseUrl: 'https://c858-2401-4900-8842-575f-1530-e15d-dffe-4301.ngrok-free.app',
  baseUrl: 'https://react-native-pz5p.onrender.com/',



  prepareHeaders: async headers => {
    const token = await getToken();

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
      //    headers.set('Authorizatio  n', `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MzkyOGMyYzIxNjczYjVkZDFkODZjZCIsImVtYWlsIjoiY2h1Z2VuNzQzQGdtYWlsLmNvbSIsInJvbGUiOiJjbGllbnQiLCJpYXQiOjE3Njg1NDcwNTUsImV4cCI6MTc2OTE1MTg1NX0.7nj6Ptbk-z7IWBN0vv6kVw3F58gg8c3PPXGJf74josg`);
    }
    headers.set('x-client-type', 'mobile-app');

    console.log(headers, "header")
    return headers;
  }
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
  console.log(result, "result", '00000000000000000000000000')

  // if token expire logout user manually  ---end
  console.log('result ----------------------------')
  console.log(result)
  console.log("==================")
  return result;

};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Category', 'Service'],
  endpoints: () => ({}),
});
