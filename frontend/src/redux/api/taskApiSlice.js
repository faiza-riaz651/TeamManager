import { apiSlice } from "./apiSlice.js";

const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createTask: builder.mutation({
      query: (taskData) => ({
        url: "/tasks",
        method: "POST",
        body: taskData,
      }),
    }),

    getAllTasksInTeam: builder.query({
      query: (team) => ({
        url: `/tasks/allTasksInTeam/${team}`,
      }),
    }),

    getTasksUnderStaff: builder.query({
      query: () => ({
        url: "/tasks/allTasks",
      }),
    }),

    getATask: builder.query({
      query: (_id) => ({
        url: `/tasks/task/${_id}`,
      }),
    }),

    updateTaskStatus: builder.mutation({
      query: ({ _id, status }) => ({
        url: `/tasks/task/statusUpdate/${_id}`,
        method: "PUT",
        body: { status },
      }),
    }),
    deleteATask: builder.mutation({
      query: (_id) => ({ url: `/tasks/task/${_id}`, method: "DELETE" }),
    }),

    updateTaskDeadline: builder.mutation({
      query: ({ _id, dueDate }) => ({
        url: `/tasks/task/duedateUpdate/${_id}`,
        method: "PUT",
        body: { dueDate },
      }),
    }),
  }),
});
export const {
  useCreateTaskMutation,
  useGetAllTasksInTeamQuery,
  useGetTasksUnderStaffQuery,
  useGetATaskQuery,
  useUpdateTaskStatusMutation,
  useUpdateTaskDeadlineMutation,
  useDeleteATaskMutation,
} = userApiSlice;
