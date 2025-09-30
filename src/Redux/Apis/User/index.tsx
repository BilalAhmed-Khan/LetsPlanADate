import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
    reducerPath: 'userApi',

    baseQuery: fetchBaseQuery({
        baseUrl: 'https://custom-dev.onlinetestingserver.com/danty-backend/api/',

        prepareHeaders: (headers, { getState }: any) => {
            headers.set('Accept', `application/json`);
            let token = getState()?.auth?.token;
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),

    endpoints: builder => ({
        // Get ---------------------------------------------------------------------------------------------------------------------------------------------
        getUserProfile: builder.query<any, void>({
            query: () => 'user/profile',
        }),

        getNotifications: builder.query({
            query: ({ page, type }) => ({
                url: `user/notification/${type}/list`,
                method: 'GET',
                params: page,
            }),
        }),

        deleteAccount: builder.query<any, void>({
            query: () => 'user/delete-account',
        }),

        // Post --------------------------------------------------------------------------------------------------------------------------------------------
        changePassword: builder.mutation<any, FormData>({
            query: formData => ({
                url: 'user/change-password',
                method: 'POST',
                body: formData,
                formData: true,
            }),
        }),

        updateProfile: builder.mutation<any, FormData>({
            query: formData => ({
                url: `user/profile/update`,
                method: 'POST',
                body: formData,
                formData: true,
            }),
        }),

        updateProfileMedia: builder.mutation<any, FormData>({
            query: formData => ({
                url: `user/profile/update/media`,
                method: 'POST',
                body: formData,
                formData: true,
            }),
        }),

        markNotification: builder.mutation({
            query: ({
                type,
                formData,
            }: {
                type: 'read' | 'unread';
                formData: FormData;
            }) => ({
                url: `user/notification/${type}`,
                method: 'POST',
                body: formData,
            }),
        }),
    }),
});

export const {
    // Get ---------------------------------------------------------------------------------------------------------------------------------------------
    useGetUserProfileQuery,
    useGetNotificationsQuery,
    useLazyDeleteAccountQuery,

    // Post ---------------------------------------------------------------------------------------------------------------------------------------------
    useChangePasswordMutation,
    useUpdateProfileMutation,
    useUpdateProfileMediaMutation,
    useMarkNotificationMutation,
} = userApi;
