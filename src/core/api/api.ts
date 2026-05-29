/**
 * Base RTK Query API definition for the Annapolis Municipal Digital Experience Platform.
 * Feature modules inject their own endpoints into this base API.
 */
import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from './axiosBaseQuery';
import env from '@/core/env';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery({ baseUrl: env.API_URL }),
  tagTypes: [
    'Auth',
    'Registration',
    'User',
    'ServiceRequest',
    'Permit',
    'Payment',
    'Notification',
  ],
  endpoints: () => ({}),
});

export default api;
