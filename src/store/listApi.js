import { api } from "./api";

export const listApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getLists: builder.query({
      query: (boardId) => `/boards/${boardId}/lists`,
      providesTags: (result) =>
        result
          ? [
              ...result.map((list) => ({ type: "List", id: list._id })),
              { type: "List", id: "LIST" },
            ]
          : [{ type: "List", id: "LIST" }],
    }),
    createList: builder.mutation({
      query: ({ boardId, listData }) => ({
        url: `/boards/${boardId}/lists`,
        method: "POST",
        body: listData,
      }),
      invalidatesTags: (result, error, { boardId }) => [
        { type: "List", id: "LIST" },
        { type: "Board", id: boardId },
        { type: "Activity", id: boardId },
      ],
    }),
    updateList: builder.mutation({
      query: ({ boardId, listId, updatedList, updatedBy }) => ({
        url: `/boards/${boardId}/lists/${listId}`,
        method: "PATCH",
        body: { updatedList, updatedBy },
      }),
      invalidatesTags: (result, error, { boardId, listId }) => [
        { type: "List", id: listId },
        { type: "List", id: "LIST" },
        { type: "Board", id: boardId },
        { type: "Activity", id: boardId },
      ],
    }),
    deleteList: builder.mutation({
      query: ({ boardId, listId, logMessage, updatedBy }) => ({
        url: `/boards/${boardId}/lists/${listId}`,
        method: "DELETE",
        body: { logMessage, updatedBy },
      }),
      invalidatesTags: (result, error, { boardId, listId }) => [
        { type: "List", id: listId },
        { type: "List", id: "LIST" },
        { type: "Board", id: boardId },
        { type: "Activity", id: boardId },
      ],
    }),
    reorderList: builder.mutation({
      query: ({ boardId, updatedList }) => ({
        url: `/boards/${boardId}/lists/reorder`,
        method: "PUT",
        body: updatedList,
      }),
      invalidatesTags: (result, error, { boardId }) => [
        { type: "List", id: "LIST" },
        { type: "Board", id: boardId },
      ],
    }),
  }),
});

export const {
  useGetListsQuery,
  useCreateListMutation,
  useUpdateListMutation,
  useDeleteListMutation,
  useReorderListMutation,
} = listApi;