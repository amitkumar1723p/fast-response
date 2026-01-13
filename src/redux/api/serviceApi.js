import { baseApi } from './baseApi';

export const serviceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getServicesWithFilters: builder.query({
      query: (params = {}) => ({
        url: '/serviceCard/show',
        params,
      }),

      // backend: { success, services, total, page }
      transformResponse: (res) => res.services ?? [],

      providesTags: ['Service'],
    }),
  }),
});

export const {
  useGetServicesWithFiltersQuery,
  useLazyGetServicesWithFiltersQuery, // 👈 ADD THIS
} = serviceApi;
