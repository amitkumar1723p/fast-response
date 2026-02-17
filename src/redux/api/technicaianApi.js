



import { baseApi } from './baseApi';

export const serviceApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        TechnicianDataCount: builder.query({
            query: (params) => ({
                url: 'technicaian/summary-count-1',
                params,
            }),
            keepUnusedDataFor: 30,
            refetchOnFocus: false,
        }),


           // 🔥 ALL WORK ORDERS
    technicianAllOrder: builder.query({
      query: () => ({
        url: 'technicaian/summary',
      }),
      keepUnusedDataFor: 30,
      refetchOnFocus: false,
    }),
    }),
     
});

export const {
    useTechnicianDataCountQuery ,
 useTechnicianAllOrderQuery
} = serviceApi;



