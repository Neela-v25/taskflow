import { api } from "./api";

export const boardApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllBoards: builder.query({
      query: () => "/boards",
      providesTags: [{ type: "Board", id: "LIST" }],
    }),
    getBoardData: builder.query({
      query: (boardId) => `/boards/${boardId}`,
      providesTags: (result) => [{ type: "Board", id: result.board._id }],
    }),
    createBoard: builder.mutation({
      query: ({ boardData }) => ({
        url: "/boards",
        method: "POST",
        body: boardData,
      }),
      invalidatesTags: [{ type: "Board", id: "LIST" }],
    }),
    updateBoard: builder.mutation({
      query: ({ boardId, updatedBoard }) => ({
        url: `/boards/${boardId}`,
        method: "PATCH",
        body: updatedBoard,
      }),
      invalidatesTags: (result) => [{ type: "Board", id: result._id }],
    }),
    getAllLogs: builder.query({
      query: ({ boardId, limit = 10, skip = 0, entityId } = {}) => {
        const params = new URLSearchParams();
        params.append("boardId", boardId);
        params.append("limit", limit);
        params.append("skip", skip);
        if (entityId !== undefined && entityId !== null) {
          params.append("entityId", entityId);
        }
        return `/boards/activitylog?${params.toString()}`;
      },
      providesTags: (result, error, { boardId }) => [
        { type: "Activity", id: boardId },
      ],
    }),
    deleteBoard: builder.mutation({
      query: ({ boardId }) => ({
        url: `/boards/${boardId}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Board", id: "LIST" }],
    }),
  }),
});

export const {
  useGetAllBoardsQuery,
  useGetBoardDataQuery,
  useCreateBoardMutation,
  useUpdateBoardMutation,
  useLazyGetAllLogsQuery,
  useGetAllLogsQuery,
  useDeleteBoardMutation
} = boardApi;
