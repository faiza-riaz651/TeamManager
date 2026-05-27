import { apiSlice } from "./apiSlice.js";

const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (registrationData) => ({
        url: `/users`,
        method: "POST",
        body: registrationData,
      }),
      invalidatesTags: ["Users"],
    }),

    login: builder.mutation({
      query: (loginData) => ({
        url: `users/login`,
        method: "POST",
        body: loginData,
      }),
    }),

    logout: builder.mutation({
      query: () => ({
        url: `users/logout`,
        method: "POST",
      }),
      invalidatesTags: ["Users"],
    }),

    getAllStaff: builder.query({
      query: () => ({
        url: "users/manager/allStaff",
      }),
    }),

    getAllUsers: builder.query({
      query: () => ({
        url: "/users/admin/users",
      }),
    }),
  }),
});
export const {
  useRegisterUserMutation,
  useLoginMutation,
  useLogoutMutation,
  useGetAllStaffQuery,
  useGetAllUsersQuery,
} = userApiSlice;
