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
  }),
});
export const { useCreateTeamMutation, useViewAllTeamsQuery } = userApiSlice;
