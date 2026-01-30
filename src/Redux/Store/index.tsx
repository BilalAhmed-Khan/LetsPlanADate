import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { persistReducer, persistStore } from 'redux-persist';
import { authApi } from '../Apis/Auth';
import { userApi } from '../Apis/User';
import AuthSlice from '../Slice/AuthSlice';
import agoraCallReducer from '../Slice/AgoraCallSlice';
import { chatApi } from '../Apis/Chat';
import { generalContentApi } from '../Apis/GeneralContent';

const apiErrorHandler = (store: any) => (next: any) => (action: any) => {
    if (action.type.endsWith('/rejected')) {
        // Skip showing error toast for login – handled separately / no toast on login
        if (action.type.includes('login')) {
            return next(action);
        }
        
        // Get endpoint name from RTK Query action meta
        const endpointName = action?.meta?.arg?.endpointName || '';
        
        // Skip showing error toast for HomePage and ChatScreen API calls
        // These screens handle errors gracefully in their UI
        const silentEndpoints = [
            'searchProfiles',
            'getSubscriptionLogs',
            'getChatList',
            'getUserProfile',
            'getNotifications',
        ];
        
        if (silentEndpoints.includes(endpointName)) {
            return next(action);
        }
        
        console.log('Rejected action:', JSON.stringify(action, null, 2));
        
        let errorMessage = '';
        const payload = action?.payload;
        
        // Handle different error structures from RTK Query
        if (payload) {
            // Network errors (FETCH_ERROR) - no internet or server unreachable
            if (payload.status === 'FETCH_ERROR') {
                errorMessage = payload.error || 'Network error. Please check your internet connection.';
            }
            // HTTP errors with data
            else if (payload.data) {
                // Try various common error message paths
                errorMessage = 
                    payload.data.message || 
                    payload.data.error || 
                    payload.data.data?.message ||
                    payload.data.data?.error ||
                    payload.data.errors?.message ||
                    (typeof payload.data === 'string' ? payload.data : '');
                
                // If still no message but we have a status, provide a generic message
                if (!errorMessage && payload.status) {
                    if (payload.status === 401) {
                        errorMessage = action.type.includes('login')
                            ? 'Invalid email or password. Please try again.'
                            : 'Unauthorized. Please login again.';
                    } else if (payload.status === 403) {
                        errorMessage = 'Access forbidden.';
                    } else if (payload.status === 404) {
                        errorMessage = 'Resource not found.';
                    } else if (payload.status >= 500) {
                        errorMessage = 'Server error. Please try again later.';
                    } else if (payload.status >= 400) {
                        errorMessage = 'Request failed. Please check your input.';
                    }
                }
            }
            // Serialization/Parsing errors
            else if (payload.status === 'PARSING_ERROR') {
                errorMessage = payload.error || 'Failed to parse server response.';
            }
            // Custom error format
            else if (payload.error) {
                errorMessage = payload.error;
            }
            // Fallback for unknown error structure
            else if (payload.message) {
                errorMessage = payload.message;
            }
        }
        
        if (errorMessage && errorMessage.trim()) {
            Toast.show({
                text1: 'Error',
                text2: errorMessage,
                type: 'error',
            });
        } else {
            console.warn('API error occurred but no error message could be extracted. Full payload:', payload);
            Toast.show({
                text1: 'Error',
                text2: 'An unexpected error occurred. Please try again.',
                type: 'error',
            });
        }
    }
    return next(action);
};

const authConfig = {
    key: 'dante',
    storage: AsyncStorage,
};

const authReducer = persistReducer(authConfig, AuthSlice);

const rootReducer = combineReducers({
    auth: authReducer,
    agoraCall: agoraCallReducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [chatApi.reducerPath]: chatApi.reducer,
    [generalContentApi.reducerPath]: generalContentApi.reducer,
});

export const store = configureStore({
    reducer: rootReducer,
    middleware: getDefaultMiddleware =>
        getDefaultMiddleware({
            immutableCheck: false,
            serializableCheck: false,
        })
            .concat(authApi.middleware)
            .concat(userApi.middleware)
            .concat(chatApi.middleware)
            .concat(apiErrorHandler)
            .concat(generalContentApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const persistor = persistStore(store);
