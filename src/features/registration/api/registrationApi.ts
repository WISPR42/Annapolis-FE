import { api } from '@/core/api';
import type {
  RegistrationFormData,
  RegistrationResponse,
  Address,
  AddressValidationResult,
} from '../models';

const registrationApi = api.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation<RegistrationResponse, Omit<RegistrationFormData, 'confirmPassword'>>({
      query: (body) => ({
        url: '/auth/register',
        method: 'POST',
        data: body,
      }),
    }),
    checkEmailAvailability: builder.query<{ available: boolean; message?: string }, string>({
      query: (email) => ({
        url: '/auth/check-email',
        method: 'GET',
        params: { email },
      }),
    }),
    validateAddress: builder.mutation<AddressValidationResult, Address>({
      query: (body) => ({
        url: '/gis/validate-address',
        method: 'POST',
        data: body,
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useCheckEmailAvailabilityQuery,
  useLazyCheckEmailAvailabilityQuery,
  useValidateAddressMutation,
} = registrationApi;
