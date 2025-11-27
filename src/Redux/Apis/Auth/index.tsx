import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApi = createApi({
    reducerPath: 'authApi',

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
        login: builder.mutation({
            query: body => ({
                url: `user/login`,
                method: 'POST',
                body,
            }),
        }),

        logout: builder.mutation({
            query: () => ({
                url: `user/logout`,
                method: 'POST',
            }),
        }),

        signup: builder.mutation({
            query: body => ({
                url: `user/signup`,
                method: 'POST',
                body,
            }),
        }),

        forgotPassword: builder.mutation({
            query: body => ({
                url: `reset/password`,
                method: 'POST',
                body,
            }),
        }),

        verifycode: builder.mutation({
            query: body => ({
                url: `verify/code`,
                method: 'POST',
                body,
            }),
        }),

        resetPassword: builder.mutation<any, FormData>({
            query: formData => ({
                url: 'set/password',
                method: 'POST',
                body: formData,
            }),
        }),
    }),
});

export const {
    useLoginMutation,
    useLogoutMutation,
    useSignupMutation,
    useForgotPasswordMutation,
    useVerifycodeMutation,
    useResetPasswordMutation,
} = authApi;
