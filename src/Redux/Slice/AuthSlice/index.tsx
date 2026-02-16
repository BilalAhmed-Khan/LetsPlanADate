import { createSlice } from '@reduxjs/toolkit';
import { authApi } from '../../Apis/Auth';
import { RootState } from '../../store';

const AuthSlice = createSlice({
  name: 'auth',

  initialState: {
    isLoggedIn: false,
    token: null,
    user: null,
    rememberedCredentials: { isRemembered: false, email: '', password: '' },
    hasShownVerifyModalThisSession: false,
  },

  reducers: {
    logOut: state => {
      state.isLoggedIn = false;
      state.token = null;
      state.user = null;
    },
    setVerifyModalShownThisSession: state => {
      state.hasShownVerifyModalThisSession = true;
    },
    rememberCredentials: (state, action) => {
      state.rememberedCredentials = action.payload;
    },
  },

  extraReducers: builder => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, action: { payload: any }) => {
        console.log('Login Payload : ', action?.payload);

        state.user = action?.payload?.data?.user;
        state.token = action?.payload?.data?.token;
        state.isLoggedIn = true;
        state.hasShownVerifyModalThisSession = false;
      },
    );
    builder.addMatcher(
      authApi.endpoints.signup.matchFulfilled,
      (state, action: { payload: any }) => {
        console.log('Signup Payload : ', action?.payload);

        state.user = action?.payload?.data?.user;
        state.token = action?.payload?.data?.token;
        state.hasShownVerifyModalThisSession = false;
      },
    );
  },
});

export const { logOut, rememberCredentials, setVerifyModalShownThisSession } =
  AuthSlice.actions;

export default AuthSlice.reducer;

export const selectLoggedIn = (state: RootState) => state.auth.isLoggedIn;
export const selectUser = (state: RootState) => state.auth.user;
export const getRememberedCredetials = (state: RootState) =>
  state.auth.rememberedCredentials;
