import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
    reducerPath: 'userApi',
    tagTypes: ['Reminders'],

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
            query: () => 'user/profile/delete',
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

        updateProfile: builder.mutation<any, any>({
            query: body => ({
                url: `user/profile/update`,
                method: 'POST',
                body: body,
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

        searchProfiles: builder.mutation<any, any>({
            query: (body) => ({
                url: 'user/search',
                method: 'POST',
                body: body,
            }),
        }),

        likeUser: builder.query<any, { userId: number }>({
            query: ({ userId }) => ({
                url: `user/like/${userId}`,
                method: 'GET',
            }),
        }),

        passUser: builder.query<any, { userId: number }>({
            query: ({ userId }) => ({
                url: `user/pass/${userId}`,
                method: 'GET',
            }),
        }),

        favoriteUser: builder.mutation<any, { userId: number }>({
            query: ({ userId }) => ({
                url: `user/favorite/${userId}`,
                method: 'POST',
            }),
        }),

        getSubscriptionPlans: builder.query<any, void>({
            query: () => 'user/plans',
        }),

        getUserSubscriptions: builder.query<any, void>({
            query: () => 'user/subscription',
        }),

        getSubscriptionLogs: builder.query<any, void>({
            query: () => 'user/subscription/logs',
        }),

        // Likes / views lists
        getLikesMe: builder.query<any, void>({
            query: () => 'user/likes-me',
        }),

        getMyLikes: builder.query<any, void>({
            query: () => 'user/my-likes',
        }),

        getViewedMe: builder.query<any, void>({
            query: () => 'user/viewed-me',
        }),

        // Blocked users list
        getBlockedUsers: builder.query<any, void>({
            query: () => 'user/blocked-users',
        }),

        // Get user profile by ID
        getUserProfileById: builder.query<any, { userId: number }>({
            query: ({ userId }) => `user/profile/${userId}`,
        }),

        // Reminder endpoints
        createReminder: builder.mutation<any, {
            title: string;
            description: string;
            reminder_date: string;
            reminder_time: string;
            chat_id: number;
        }>({
            query: (body) => ({
                url: 'user/chats/reminders',
                method: 'POST',
                body: body,
            }),
            invalidatesTags: (result, error, arg) => [{ type: 'Reminders' as const, id: arg.chat_id }],
        }),

        // Get upcoming reminders for a specific chat
        getReminders: builder.query<any, { chat_id: number }>({
            query: ({ chat_id }) => `user/chats/${chat_id}/reminders/upcoming`,
            providesTags: (result, error, { chat_id }) => [{ type: 'Reminders' as const, id: chat_id }],
        }),

        // Get single reminder by ID
        getReminderById: builder.query<any, { id: number }>({
            query: ({ id }) => `user/chats/reminders/${id}`,
        }),

        updateReminder: builder.mutation<any, {
            id: number;
            title?: string;
            description?: string;
            reminder_date?: string;
            reminder_time?: string;
        }>({
            query: ({ id, ...body }) => ({
                url: `user/reminders/${id}`,
                method: 'PUT',
                body: body,
            }),
            invalidatesTags: ['Reminders'],
        }),

        deleteReminder: builder.mutation<any, { id: number }>({
            query: ({ id }) => ({
                url: `user/chats/reminders/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Reminders'],
        }),

        // Virtual gifts endpoint
        getVirtualGifts: builder.query<any, void>({
            query: () => 'user/gifts/virtual',
        }),

        // Greeting cards endpoint
        getGreetingCards: builder.query<any, void>({
            query: () => 'user/gifts/greeting-card',
        }),

        // My purchased virtual gifts endpoint
        getMyVirtualGifts: builder.query<any, void>({
            query: () => 'user/gifts/my-virtual',
        }),

        // My purchased greeting cards endpoint
        getMyGreetingCards: builder.query<any, void>({
            query: () => 'user/gifts/my-greeting-card',
        }),

        // Coin packages
        getCoinPackages: builder.query<any, void>({
            query: () => 'user/coin-packages',
        }),

        // Coins balance
        getCoinsBalance: builder.query<any, void>({
            query: () => 'user/coins/balance',
        }),

        // Purchase coins
        purchaseCoins: builder.mutation<any, { coin_package_id: number; payment_method: string } | { coin_package_id: number; payment_intent_id: string }>({
            query: (body) => ({
                url: 'user/coins/purchase',
                method: 'POST',
                body,
            }),
        }),

        // Buy virtual gift (multipart form)
        buyGift: builder.mutation<any, { gift_id: number | string; quantity: number | string }>({
            query: ({ gift_id, quantity }) => {
                const formData = new FormData();
                formData.append('gift_id', String(gift_id));
                formData.append('quantity', String(quantity));
                return {
                    url: 'user/gifts/buy',
                    method: 'POST',
                    body: formData,
                    formData: true,
                } as any;
            },
        }),

        // Send gift to another user (multipart form)
        sendGift: builder.mutation<
            any,
            { gift_id: number | string; quantity: number | string; user_id: number | string }
        >({
            query: ({ gift_id, quantity, user_id }) => {
                const formData = new FormData();
                formData.append('gift_id', String(gift_id));
                formData.append('quantity', String(quantity));
                formData.append('user_id', String(user_id));
                return {
                    url: 'user/gifts/send',
                    method: 'POST',
                    body: formData,
                    formData: true,
                } as any;
            },
        }),

        // Apply for affiliate (GET)
        applyForAffiliate: builder.query<any, void>({
            query: () => 'user/apply-for-affiliate',
        }),

        // Deactivate user account
        deactivateAccount: builder.query<any, void>({
            query: () => 'user/profile/deactivate/',
        }),

        // Block user
        blockUser: builder.mutation<any, { user_id: number | string }>({
            query: ({ user_id }) => {
                const formData = new FormData();
                formData.append('user_id', String(user_id));
                return {
                    url: 'user/block-user',
                    method: 'POST',
                    body: formData,
                    formData: true,
                } as any;
            },
        }),

        // Unmatch user
        unmatchUser: builder.query<any, { user_id: number | string }>({
            query: ({ user_id }) => ({
                url: `user/unmatch/${user_id}`,
                method: 'GET',
            }),
        }),

        // Get my favorites
        getMyFavorites: builder.query<any, void>({
            query: () => 'user/favorites',
        }),

        // Get favorited me
        getFavoritedMe: builder.query<any, void>({
            query: () => 'user/favorites/of-me',
        }),

        // Auto reply
        getAutoReplies: builder.query<any, void>({
            query: () => 'user/auto-reply',
        }),

        setAutoReply: builder.mutation<any, { message: string }>({
            query: ({ message }) => {
                const formData = new FormData();
                formData.append('message', message);
                return {
                    url: 'user/auto-reply',
                    method: 'POST',
                    body: formData,
                    formData: true,
                } as any;
            },
        }),

        toggleAutoReply: builder.mutation<any, { id: number | string }>({
            query: ({ id }) => {
                const formData = new FormData();
                formData.append('id', String(id));
                return {
                    url: 'user/auto-reply/toggle',
                    method: 'POST',
                    body: formData,
                    formData: true,
                } as any;
            },
        }),

        // Verify profile with ID card and selfie
        verifyProfile: builder.mutation<any, FormData>({
            query: formData => ({
                url: 'user/profile/verify',
                method: 'POST',
                body: formData,
                formData: true,
            }),
        }),

        // Hide profile toggle
        hideProfileToggle: builder.mutation<any, void>({
            query: () => ({
                url: 'user/profile/hide-toggle',
                method: 'POST',
                body: {},
            }),
        }),
    }),
});

export const {
    // Get ---------------------------------------------------------------------------------------------------------------------------------------------
    useGetUserProfileQuery,
    useGetNotificationsQuery,
    useLikeUserQuery,
    usePassUserQuery,
    useGetSubscriptionPlansQuery,
    useGetUserSubscriptionsQuery,
    useGetSubscriptionLogsQuery,
    useGetUserProfileByIdQuery,
    useGetLikesMeQuery,
    useGetMyLikesQuery,
    useGetViewedMeQuery,
    useGetBlockedUsersQuery,
    useGetRemindersQuery,
    useGetReminderByIdQuery,
    useGetVirtualGiftsQuery,
    useGetGreetingCardsQuery,
    useGetMyVirtualGiftsQuery,
    useGetMyGreetingCardsQuery,
    useGetCoinPackagesQuery,
    useGetCoinsBalanceQuery,
    useUnmatchUserQuery,
    useLazyUnmatchUserQuery,

    // Post ---------------------------------------------------------------------------------------------------------------------------------------------
    useChangePasswordMutation,
    useUpdateProfileMutation,
    useUpdateProfileMediaMutation,
    useMarkNotificationMutation,
    useSearchProfilesMutation,
    useFavoriteUserMutation,
    useCreateReminderMutation,
    useUpdateReminderMutation,
    useDeleteReminderMutation,
    usePurchaseCoinsMutation,
    useBuyGiftMutation,
    useSendGiftMutation,
    useApplyForAffiliateQuery,
    useLazyApplyForAffiliateQuery,
    useDeactivateAccountQuery,
    useLazyDeactivateAccountQuery,
    useDeleteAccountQuery,
    useLazyDeleteAccountQuery,
    useBlockUserMutation,
    useGetMyFavoritesQuery,
    useGetFavoritedMeQuery,
    useGetAutoRepliesQuery,
    useSetAutoReplyMutation,
    useToggleAutoReplyMutation,
    useVerifyProfileMutation,
    useHideProfileToggleMutation,
} = userApi;
