  



  import { baseApi } from './baseApi';

  export const serviceApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

      // getServicesWithFilters: builder.query({
      //   query: (params) => ({
      //     url: '/serviceCard/show',
      //     params,
      //   }),

      //   // 🔑 Cache sirf category ke base pe
      //   serializeQueryArgs: ({ endpointName, queryArgs }) =>
      //     `${endpointName}-${queryArgs.category}`,

      //   // 🔄 Pagination / scroll pe merge
      //   merge: (currentCache, newData, { arg }) => {
      //     if (arg.page === 1) return newData;
      //     currentCache.data.push(...newData.data);
      //   },

      //   // ⏱️ Ideal cache time
      //   keepUnusedDataFor: 60,

      //   // 🔄 App foreground pe fresh data
      //   refetchOnFocus: true,
      // })

getHomeServices: builder.query({
  query: (params) => ({
    url: '/serviceCard/show',
    params,
  }),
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



