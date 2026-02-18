
import { baseApi } from './baseApi';

export const serviceApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        TechnicianDataCount: builder.query({
            query: (params) => ({
                url: 'technicaian/summary-count-1',
                params,
            }),
providesTags: [{ type: "OrderSummaryCard", id: "Technicaian-List" }] ,
            keepUnusedDataFor: 30,
            refetchOnFocus: false,
        }),
        // 🔥 ALL WORK ORDERS
        technicianAllOrder: builder.query({
            query: () => ({
                url: 'technicaian/summary',
            }),
            providesTags: [{ type: "OrderSummaryCount", id: "Technicaian-List" }] ,
            keepUnusedDataFor: 30,
            refetchOnFocus: false,
        }),

        // ApproveJob: builder.mutation({
        //     query: body => ({
        //         url: '/technicaian/approve-job',
        //         method: 'POST',
        //         body,
        //     }),


        // }),
ApproveJob: builder.mutation({
  query: ({ workId }) => ({
    url: '/technicaian/approve-job',
    method: 'POST',
    
    body: { workId },
    
  }),
  invalidatesTags: [
    { type: "OrderSummaryCard", id: "Technicaian-List" },
    { type: "OrderSummaryCount", id: "Technicaian-List" }
  ],
}), 

    }),

});

export const {
    useTechnicianDataCountQuery,
    useTechnicianAllOrderQuery,
    useApproveJobMutation

} = serviceApi;



