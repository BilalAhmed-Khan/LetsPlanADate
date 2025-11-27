import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const chatApi = createApi({
    reducerPath: 'chatApi',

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

    tagTypes: ['ChatList', 'Chat'],

    endpoints: builder => ({
        // Get ---------------------------------------------------------------------------------------------------------------------------------------------
        getChatList: builder.query<any, { search?: string; status?: string }>({
            query: () => 'user/chat/getChatList',
            keepUnusedDataFor: 0,
            providesTags: ['ChatList'],
        }),

        getChat: builder.query<any, { chat_id: string }>({
            query: ({ chat_id }) => `user/chat/getChat/${chat_id}`,
            providesTags: (result, error, { chat_id }) => [{ type: 'Chat', id: chat_id }],
        }),

        // Post --------------------------------------------------------------------------------------------------------------------------------------------
        createChat: builder.mutation<any, FormData>({
            query: formData => ({
                url: 'user/chat/create',
                method: 'POST',
                body: formData,
                formData: true,
            }),
            invalidatesTags: ['ChatList'],
        }),

        sendMessage: builder.mutation<any, FormData>({
            query: formData => ({
                url: 'user/chat/sendMessage',
                method: 'POST',
                body: formData,
                formData: true,
            }),
            // Invalidate both chat list and all chat queries to ensure messages are refetched
            // The API response should contain chat_id, but to be safe we invalidate all Chat tags
            invalidatesTags: (result, error, arg) => {
                // Try to get chat_id from result if available
                const chatId = result?.data?.chat_id || result?.chat_id;
                if (chatId) {
                    return [
                        'ChatList',
                        { type: 'Chat', id: String(chatId) }
                    ];
                }
                // Fallback: invalidate all Chat tags to ensure refetch
                return ['ChatList', 'Chat'];
            },
        }),
    }),
});

export const {
    // Get ---------------------------------------------------------------------------------------------------------------------------------------------
    useGetChatListQuery,
    useGetChatQuery,

    // Post ---------------------------------------------------------------------------------------------------------------------------------------------
    useCreateChatMutation,
    useSendMessageMutation,
} = chatApi;
