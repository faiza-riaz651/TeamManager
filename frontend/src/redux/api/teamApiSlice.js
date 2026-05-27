import { apiSlice } from "./apiSlice.js";

const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createTeam: builder.mutation({
      query: (teamData) => ({
        url: "/teams",
        method: "POST",
        body: teamData,
      }),
    }),
    viewAllTeams: builder.query({
      query: () => ({
        url: "/teams/allMyTeams",
      }),
    }),

    addTeamMembers: builder.mutation({
      query: ({ _id, teamMembers }) => ({
        url: `/teams/addMem/${_id}`,
        method: "PUT",
        body: { teamMembers },
      }),
    }),
    getAllTeamsByAdmin: builder.query({
      query: () => ({
        url: "/teams/allTeams",
      }),
    }),

    removeMemFromTeam: builder.mutation({
      query: ({ _id, member }) => ({
        url: `/teams/removeMem/${_id}`,
        method: "PUT",
        body: { member: member },
      }),
    }),
  }),
});
export const {
  useCreateTeamMutation,
  useViewAllTeamsQuery,
  useAddTeamMembersMutation,
  useRemoveMemFromTeamMutation,
  useGetAllTeamsByAdminQuery,
} = userApiSlice;
