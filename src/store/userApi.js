import { api } from './api';

export const userApi = api.injectEndpoints({
    endpoints: (builder) => ({
        getAllUsers: builder.query({
            query: () => "/users",
            providesTags: [{ type: "User", id: "LIST" }]
        })
    })
})

export const {
    useGetAllUsersQuery,
} = userApi;