  



  import { baseApi } from './baseApi';

  export const serviceApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

getHomeServices: builder.query({
  query: (params) => ({
    url: '/serviceCard/show',
    params,
  }),
   providesTags: ['HomeServices'], // ✅
  keepUnusedDataFor: 300,
    refetchOnFocus: false,
}),

getServicesWithFilters: builder.query({
  query: (params) => ({
    url: '/serviceCard/show',
    params,
  }),
  keepUnusedDataFor: 30,
  refetchOnFocus: false,
}),
    }),
  });

  export const {
    useGetHomeServicesQuery ,
    useGetServicesWithFiltersQuery,
    useLazyGetServicesWithFiltersQuery,
  } = serviceApi;



