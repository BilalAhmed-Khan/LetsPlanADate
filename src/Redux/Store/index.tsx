import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import Toast from 'react-native-toast-message';
import { persistReducer, persistStore } from 'redux-persist';
import { authApi } from '../Apis/Auth';
import { userApi } from '../Apis/User';
import AuthSlice from '../Slice/AuthSlice';
import { chatApi } from '../Apis/Chat';
import { generalContentApi } from '../Apis/GeneralContent';

const apiErrorHandler = (store: any) => (next: any) => (action: any) => {
    if (
        action.type.endsWith('/rejected')
    ) {
        console.log('Rejected action:', action);
        const errorMessage = action?.payload?.data?.message || action?.payload?.data?.data?.message;
        Toast.show({
            text1: 'Error',
            text2: errorMessage,
            type: 'error',
        });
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
