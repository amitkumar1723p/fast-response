  import { baseApi } from './baseApi';

  export const categoryApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
      getCategories: builder.query({
        query: () => '/serviceCard/categories',

        // backend: { success, categories }
        transformResponse: (res) => res.categories ?? [],

        providesTags: ['Category'],
      }),
    }),
  });

  export const {
      useGetCategoriesQuery, // ✅ NOW MATCHES SCREEN
  } = categoryApi;
