/**
 * Redux store configuration for the Annapolis Municipal Digital Experience Platform.
 */
import { configureStore } from '@reduxjs/toolkit';
import { api } from '@/core/api';
import authReducer from '@/core/auth/authSlice';
import notificationReducer from '@/core/store/notificationSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    notification: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
