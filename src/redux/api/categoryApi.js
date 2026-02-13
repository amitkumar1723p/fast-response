import { baseApi } from './baseApi';

export const categoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: () => '/serviceCard/categories',

      // backend: { success, categories }
      transformResponse: (res) => res.categories ?? [],
      providesTags: ['Category'],
      keepUnusedDataFor: 60,  // 🔥 60 sec cache
      refetchOnMountOrArgChange: false, // ❌ dubara call nahi hogi
    }),
  }),
});

export const {
  useGetCategoriesQuery, // ✅ NOW MATCHES SCREEN
} = categoryApi;
