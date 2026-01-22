import { api } from "./api";

export const taskApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllTasksByBoardId: builder.query({
      query: ({ boardId, listId }) =>
        `/boards/${boardId}/lists/${listId}/tasks`,
      providesTags: (result) =>
        result
          ? [
              ...result.map((task) => ({ type: "Task", id: task._id })),
              { type: "Task", id: "LIST" },
            ]
          : { type: "Task", id: "LIST" },
    }),
    createTask: builder.mutation({
      query: ({ boardId, listId, taskData }) => ({
        url: `/boards/${boardId}/lists/${listId}/tasks`,
        method: "POST",
        body: taskData,
      }),
      invalidatesTags: (result, error, { boardId, listId }) => [
        { type: "Task", id: "LIST" },
        { type: "List", id: listId },
        { type: "Board", id: boardId },
        { type: "Activity", id: boardId },
      ],
    }),
    updateTask: builder.mutation({
      query: ({ boardId, listId, taskId, updatedTask, updatedBy }) => ({
        url: `/boards/${boardId}/lists/${listId}/tasks/${taskId}`,
        method: "PATCH",
        body: { updatedTask, updatedBy },
      }),
      invalidatesTags: (result, error, { boardId }) => [
        { type: "Task", id: "LIST" },
        { type: "List", id: "LIST" },
        { type: "Board", id: boardId },
        { type: "Activity", id: boardId },
      ],
    }),
    reorderTask: builder.mutation({
      query: ({ boardId, listId, updatedTask }) => ({
        url: `/boards/${boardId}/lists/${listId}/tasks/reorder`,
        method: "PUT",
        body: updatedTask,
      }),
      invalidatesTags: [{ type: "List", id: "LIST" }],
    }),
    deleteTask: builder.mutation({
      query: ({ boardId, listId, taskId, logMessage, updatedBy }) => ({
        url: `/boards/${boardId}/lists/${listId}/tasks/${taskId}`,
        method: "DELETE",
        body: { logMessage, updatedBy },
      }),
      invalidatesTags: (result, error, { boardId }) => [
        { type: "Task", id: "LIST" },
        { type: "Board", id: boardId },
        { type: "Activity", id: boardId },
      ],
    }),
    getComments: builder.query({
      query: ({ boardId, listId, taskId }) =>
        `/boards/${boardId}/lists/${listId}/tasks/${taskId}/comments`,
      providesTags: (result, error, { taskId }) => [
        { type: "Comment", id: taskId },
      ],
    }),
    createComment: builder.mutation({
      query: ({ boardId, listId, taskId, comment }) => ({
        url: `/boards/${boardId}/lists/${listId}/tasks/${taskId}/comments`,
        method: "POST",
        body: comment,
      }),
      invalidatesTags: (result, error, { taskId }) => [
        { type: "Comment", id: taskId },
        { type: "List", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllTasksByBoardIdQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useReorderTaskMutation,
  useDeleteTaskMutation,
  useGetCommentsQuery,
  useCreateCommentMutation,
} = taskApi;
